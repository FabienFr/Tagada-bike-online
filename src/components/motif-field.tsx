'use client'

import { useEffect, useRef } from 'react'
import { createMotif, type MotifLayout, type MotifShape } from '@/lib/motif'

type MotifFieldProps = {
  shape: MotifShape
  layout: MotifLayout
  color: string
  curtain?: boolean
  className?: string
}

export const MotifField = ({ shape, layout, color, curtain = false, className = '' }: MotifFieldProps) => {
  const canvas = useRef<HTMLCanvasElement>(null)
  const cover = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!canvas.current) return
    const destroy = createMotif(canvas.current, { shape, layout, color, curtain })
    if (cover.current) cover.current.style.display = 'none'
    return destroy
  }, [shape, layout, color, curtain])

  return (
    <div aria-hidden className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}>
      {/* Tient lieu de rideau avant l'hydratation, puis s'efface seul si le script ne démarre pas. */}
      {curtain && <div ref={cover} className="absolute inset-0 animate-lift" style={{ backgroundColor: color }} />}
      <canvas ref={canvas} className="absolute inset-0 size-full" />
    </div>
  )
}
