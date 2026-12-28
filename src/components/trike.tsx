'use client'

import Image from 'next/image'
import { useRef } from 'react'
import logo from '@/assets/Logo-Tagada.svg'
import type { Mount } from '@/lib/content'
import { gsap, MOTION_OK, useGSAP } from '@/lib/gsap'

// Position des moyeux et rayons intérieurs des jantes, en % du rendu (identiques sur les trois modèles).
const WHEELS = [
  { cx: 51.35, cy: 81.1, rx: 7.1, ry: 8.1 },
  { cx: 84.7, cy: 75.5, rx: 6.7, ry: 8.5 },
]
const SPOKES = Array.from({ length: 14 }, (_, i) => (i * 360) / 14)
const TYRE_RADIUS = 0.093
const APPROACH = 0.55

const LOGO_RATIO = logo.height / logo.width

const EMBLEMS = {
  star: `M${Array.from({ length: 10 }, (_, i) => {
    const radius = i % 2 ? 0.46 : 1
    const angle = -Math.PI / 2 + (i * Math.PI) / 5
    return `${(radius * Math.cos(angle)).toFixed(3)} ${(radius * Math.sin(angle)).toFixed(3)}`
  }).join('L')}Z`,
  diamond: 'M0 -1L0.78 0L0 1L-0.78 0Z',
  dot: 'M-1 0A1 1 0 1 1 1 0A1 1 0 1 1 -1 0Z',
} as const

type TrikeProps = { trike: NonNullable<Mount['trike']>; silk: Mount['silk']; alt: string }

/** Le triporteur roule jusqu'à sa place au défilement, roues comprises. */
export const Trike = ({ trike, silk, alt }: TrikeProps) => {
  const root = useRef<HTMLDivElement>(null)

  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      mm.add(MOTION_OK, () => {
        const distance = () => (root.current?.offsetWidth ?? 0) * APPROACH
        const turn = (APPROACH / TYRE_RADIUS) * (180 / Math.PI)
        gsap
          .timeline({
            defaults: { ease: 'none' },
            scrollTrigger: {
              trigger: root.current,
              start: 'top bottom',
              end: 'center 55%',
              scrub: 0.8,
              invalidateOnRefresh: true,
            },
          })
          .fromTo('[data-body]', { x: distance }, { x: 0 }, 0)
          .fromTo('[data-wheel]', { attr: { transform: `rotate(${turn})` } }, { attr: { transform: 'rotate(0)' } }, 0)
          .fromTo('[data-emblem]', { attr: { transform: 'rotate(-36) scale(0.4)' } }, { attr: { transform: 'rotate(0) scale(1)' } }, 0)
      })
    },
    { scope: root },
  )

  return (
    <div ref={root} className="relative size-full">
      {silk.emblem && (
        <svg viewBox="0 0 100 100" aria-hidden className="absolute inset-0 size-full overflow-visible">
          <g transform="translate(50 50) scale(52)">
            <path data-emblem d={EMBLEMS[silk.shape]} fill={silk.emblem} />
          </g>
        </svg>
      )}
      <div data-body className="relative size-full">
        <Image src={trike.src} alt={alt} fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-contain" />
        <svg viewBox="0 0 100 100" aria-hidden className="absolute inset-0 size-full">
          {WHEELS.map(({ cx, cy, rx, ry }) => (
            <g key={cx} transform={`translate(${cx} ${cy}) scale(${rx} ${ry})`}>
              <g data-wheel>
                {SPOKES.map((angle) => (
                  <line key={angle} x1="0.12" x2="0.98" transform={`rotate(${angle})`} className="stroke-white" strokeWidth="0.022" />
                ))}
              </g>
            </g>
          ))}
          {trike.signs.map(({ x, y, width, tilt, white }) => (
            <image
              key={x}
              href={logo.src}
              x={-width / 2}
              y={(-width * LOGO_RATIO) / 2}
              width={width}
              height={width * LOGO_RATIO}
              transform={`translate(${x} ${y}) rotate(${tilt})`}
              className={white ? 'brightness-0 invert' : undefined}
            />
          ))}
        </svg>
      </div>
    </div>
  )
}
