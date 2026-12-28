/**
 * Moteur des motifs « casaque de jockey » : une trame de losanges, d'étoiles ou
 * de pois, pleine sur les bords et qui se réduit vers le centre pour laisser
 * respirer le contenu. Chaque forme est un petit ressort : elle se retourne au
 * passage du curseur, d'une vague périodique, et penche avec le défilement.
 */
export type MotifShape = 'diamond' | 'star' | 'dot'
/** « bridge » : la trame grossit de haut en bas jusqu'à former un aplat, pour passer d'une section à l'autre. */
export type MotifLayout = 'sides' | 'bridge'

export type MotifOptions = {
  shape: MotifShape
  layout: MotifLayout
  color: string
  /** Démarre en couvrant toute la surface, puis s'ouvre depuis le centre. */
  curtain: boolean
  /** Les formes battent en colonnes, comme un égaliseur. */
  beat: boolean
}

type Cell = {
  x: number
  y: number
  weight: number
  delay: number
  angle: number
  target: number
  speed: number
  touched: boolean
}

const STEP = { diamond: Math.PI, star: (Math.PI * 2) / 5, dot: 0 } as const
const DIAMOND_ASPECT = 1.38
const STIFFNESS = 46
const DAMPING = 6.5
const SWEEP_PERIOD = 7
const SWEEP_TRAVEL = 2.6
const CURTAIN_SCALE = 2.1
const MAX_PIXELS = 6e6
// Échelle à partir de laquelle la trame ne laisse plus passer le fond.
const COVER = { diamond: 2.1, star: 4.4, dot: 1.25 } as const
// Au-delà, les formes voisines d'un pont sont trop proches pour bouger sans se chevaucher.
const FREE_SCALE = 0.55
const DOT_CONTACT = 0.82
const GUTTER = 10
const REST_SCALE = 0.84

const clamp = (value: number, min: number, max: number) => Math.min(max, Math.max(min, value))
const smooth = (value: number) => {
  const t = clamp(value, 0, 1)
  return t * t * (3 - 2 * t)
}
const easeInOut = (t: number) => (t < 0.5 ? 4 * t ** 3 : 1 - (-2 * t + 2) ** 3 / 2)

/** Marge libre de chaque côté du contenu, alignée sur les gabarits de page.tsx (max-w-7xl, px-5 puis lg:px-24). */
const marginOf = (width: number) => (width < 1024 ? 20 : Math.max(0, (width - 1280) / 2) + 96)


const tracers: Record<MotifShape, (path: Path2D, x: number, y: number, r: number, angle: number, aspect: number) => void> = {
  diamond: (path, x, y, r, angle, aspect) => {
    // Valeur absolue : un tracé retourné changerait de sens et percerait les formes voisines.
    const halfWidth = r * Math.abs(Math.cos(angle))
    const halfHeight = r * aspect
    path.moveTo(x, y - halfHeight)
    path.lineTo(x + halfWidth, y)
    path.lineTo(x, y + halfHeight)
    path.lineTo(x - halfWidth, y)
    path.closePath()
  },
  star: (path, x, y, r, angle) => {
    for (let i = 0; i < 10; i++) {
      const radius = i % 2 ? r * 0.382 : r
      const a = angle - Math.PI / 2 + (i * Math.PI) / 5
      const px = x + radius * Math.cos(a)
      const py = y + radius * Math.sin(a)
      if (i) path.lineTo(px, py)
      else path.moveTo(px, py)
    }
    path.closePath()
  },
  dot: (path, x, y, r, angle) => {
    const radius = Math.max(0, r * 0.86 * (1 + angle * 0.35))
    path.moveTo(x + radius, y)
    path.arc(x, y, radius, 0, Math.PI * 2)
  },
}

export const createMotif = (canvas: HTMLCanvasElement, options: MotifOptions) => {
  const context = canvas.getContext('2d')
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches
  const { shape, layout } = options
  const bridge = layout === 'bridge'
  let cells: Cell[] = []
  let width = 0
  let height = 0
  let radius = 0
  let aspect = 1
  let frame = 0
  let last = 0
  let clock = 0
  let sweep = 0
  let lean = 0
  let crossing = 1
  let scrollY = window.scrollY
  let pointer: { x: number; y: number } | null = null

  const build = () => {
    const box = canvas.getBoundingClientRect()
    width = box.width
    height = box.height
    const ratio = Math.min(devicePixelRatio, 2, Math.sqrt(MAX_PIXELS / Math.max(1, width * height)))
    canvas.width = Math.round(width * ratio)
    canvas.height = Math.round(height * ratio)
    context?.setTransform(ratio, 0, 0, ratio, 0, 0)

    const margin = options.curtain ? width * 0.24 : marginOf(width)
    const ideal = bridge ? (shape === 'diamond' ? clamp(width / 32, 24, 46) : clamp(width / 24, 26, 64)) : Math.min(clamp(width / 9, 40, 190), margin * 1.9)
    const columns = Math.max(4, Math.round(width / ideal))
    const pitch = width / columns
    radius = pitch / 2

    // Nombre pair de rangées, calé sur la hauteur : la trame est symétrique et finit toujours juste.
    const idealGap = shape === 'diamond' ? radius * DIAMOND_ASPECT : bridge ? radius : pitch * 0.72
    const rows = Math.max(2, Math.round(height / idealGap / 2) * 2)
    const rowGap = height / rows
    aspect = shape === 'diamond' ? rowGap / radius : 1
    const reach = Math.hypot(width, height) / 2

    cells = []
    for (let row = 0; row <= rows; row++) {
      for (let column = 0; column <= columns; column++) {
        const x = column * pitch + (row % 2 ? radius : 0)
        if (x > width + 1) continue
        const y = row * rowGap
        const fromEdge = Math.min(x, width - x)
        const weight = bridge ? row / (rows - 1) : smooth(1 - fromEdge / margin)
        if (!bridge && !options.curtain) {
          const size = radius * weight * REST_SCALE
          const cut = Math.min(y, height - y) < radius * aspect
          if (cut || size < 5 || fromEdge + size > Math.max(margin - GUTTER, 18)) continue
        }
        const delay = options.curtain
          ? (Math.hypot(x - width / 2, y - height / 2) / reach) * 0.8
          : (fromEdge / width) * 1.2
        cells.push({ x, y, weight, delay, angle: 0, target: 0, speed: 0, touched: false })
      }
    }
  }

  const scaleOf = (cell: Cell) => {
    // Le pont se remplit à mesure qu'il monte dans l'écran ; sa dernière rangée est toujours pleine.
    if (bridge) {
      const scale = COVER[shape] * clamp(cell.weight * (1.35 - 0.35 * crossing) - 0.35 * (1 - crossing), 0, 1)
      // Entre des pois qui se touchent restent des miettes de fond : on les referme d'un coup.
      return shape === 'dot' && scale > DOT_CONTACT ? scale + (scale - DOT_CONTACT) * 5 : scale
    }
    const rest = cell.weight * REST_SCALE
    if (still) return rest
    const breath = options.beat
      ? 1 + 0.22 * Math.sin(clock * 3.4 + cell.x * 0.031) * Math.sin(clock * 1.3 + cell.x * 0.011)
      : 1 + 0.07 * Math.sin(clock * 0.9 - (cell.x + cell.y) * 0.004)
    if (options.curtain) {
      const progress = easeInOut(clamp((clock - 0.25 - cell.delay) / 1.1, 0, 1))
      return CURTAIN_SCALE + (rest * breath - CURTAIN_SCALE) * progress
    }
    return rest * breath * smooth((clock - cell.delay) / 0.9)
  }

  const kick = (cell: Cell) => {
    if (shape === 'dot') cell.speed += 6
    else cell.target += STEP[shape]
  }

  const paint = (delta: number, box: DOMRect) => {
    if (!context) return
    const top = Math.max(0, -box.top)
    const bottom = still ? height : Math.min(height, innerHeight - box.top)
    context.clearRect(0, 0, width, height)
    crossing = still || !bridge ? 1 : smooth((innerHeight - box.top) / (innerHeight * 0.75))
    const path = new Path2D()
    const local = pointer && { x: pointer.x - box.left, y: pointer.y - box.top }
    const span = width + (bottom - top)
    const previous = sweep
    sweep = clamp((clock % SWEEP_PERIOD) / SWEEP_TRAVEL, 0, 1) * span * 1.1

    for (const cell of cells) {
      if (cell.y < top - radius * 3 || cell.y > bottom + radius * 3) continue
      if (!still) {
        const front = cell.x + cell.y - top
        if (clock > 2.4 && front > previous && front <= sweep) kick(cell)
        const near = !!local && Math.hypot(local.x - cell.x, local.y - cell.y) < radius * 1.15
        if (near && !cell.touched) kick(cell)
        cell.touched = near
        cell.speed += ((cell.target - cell.angle) * STIFFNESS - cell.speed * DAMPING) * delta
        cell.angle += cell.speed * delta
      }
      const scale = scaleOf(cell)
      if (scale < 0.02) continue
      const free = bridge ? scale < FREE_SCALE : true
      const twist = free ? cell.angle + (shape === 'dot' || bridge ? 0 : lean) : 0
      tracers[shape](path, cell.x, cell.y, radius * scale, twist, aspect)
    }
    context.fillStyle = options.color
    context.fill(path)
  }

  const tick = (now: number) => {
    const delta = Math.min(0.033, (now - last) / 1000)
    last = now
    clock += delta
    const velocity = window.scrollY - scrollY
    scrollY = window.scrollY
    lean += (clamp(velocity * 0.018, -0.9, 0.9) - lean) * 0.12
    paint(delta, canvas.getBoundingClientRect())
    frame = requestAnimationFrame(tick)
  }

  const stop = () => {
    cancelAnimationFrame(frame)
    frame = 0
  }
  const start = () => {
    if (frame) return
    last = performance.now()
    scrollY = window.scrollY
    frame = requestAnimationFrame(tick)
  }

  const drawStill = () => {
    // Rendu unique : toute la hauteur, quelle que soit la position de défilement.
    paint(0, new DOMRect(0, 0, width, height))
  }

  const onMove = (event: PointerEvent) => {
    pointer = event.pointerType === 'touch' ? null : { x: event.clientX, y: event.clientY }
  }
  const visibility = new IntersectionObserver(([entry]) => (entry?.isIntersecting ? start() : stop()))
  const size = new ResizeObserver(() => {
    const box = canvas.getBoundingClientRect()
    if (Math.abs(box.width - width) < 1 && Math.abs(box.height - height) < 1) return
    build()
    if (still) drawStill()
    else paint(0, box)
  })

  build()
  if (still) drawStill()
  else {
    paint(0, canvas.getBoundingClientRect())
    visibility.observe(canvas)
    window.addEventListener('pointermove', onMove, { passive: true })
  }
  size.observe(canvas)

  return () => {
    stop()
    visibility.disconnect()
    size.disconnect()
    window.removeEventListener('pointermove', onMove)
  }
}
