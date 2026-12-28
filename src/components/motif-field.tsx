'use client'

import { useEffect, useRef } from 'react'
import { createMotif, type MotifLayout, type MotifShape } from '@/lib/motif'

type MotifFieldProps = {
  shape: MotifShape
  layout: MotifLayout
  color: string
  curtain?: boolean
  beat?: boolean
  className?: string
}

export const MotifField = ({ shape, layout, color, curtain = false, beat = false, className = '' }: MotifFieldProps) => {
  const canvas = useRef<HTMLCanvasElement>(null)
  const cover = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!canvas.current) return
    const destroy = createMotif(canvas.current, { shape, layout, color, curtain, beat })
    if (cover.current) cover.current.style.display = 'none'
    return destroy
  }, [shape, layout, color, curtain, beat])

  return (
    <div aria-hidden className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}>
      {/* Tient lieu de rideau avant l'hydratation, puis s'efface seul si le script ne démarre pas. */}
      {curtain && <div ref={cover} className="absolute inset-0 animate-lift" style={{ backgroundColor: color }} />}
      <canvas ref={canvas} className="absolute inset-0 size-full" />
    </div>
  )
}

// Pas d'étoiles ici : en se rejoignant, leurs branches dessinent des piques.
type BridgeProps = { shape: Exclude<MotifShape, 'star'>; from: string; to: string }

/** Passage d'une couleur de section à la suivante, par le motif. */
export const Bridge = ({ shape, from, to }: BridgeProps) => (
  <div aria-hidden className="relative -my-px h-56 md:h-80" style={{ backgroundColor: from }}>
    <div className="absolute inset-x-0 bottom-0 h-1" style={{ backgroundColor: to }} />
    <MotifField shape={shape} layout="bridge" color={to} />
  </div>
)
