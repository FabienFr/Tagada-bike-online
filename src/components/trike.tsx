'use client'

import Image, { type StaticImageData } from 'next/image'
import { useRef } from 'react'
import { gsap, MOTION_OK, useGSAP } from '@/lib/gsap'

// Position des moyeux et rayons intérieurs des jantes, en % du rendu (identiques sur les trois modèles).
const WHEELS = [
  { cx: 51.35, cy: 81.1, rx: 7.1, ry: 8.1 },
  { cx: 84.7, cy: 75.5, rx: 6.7, ry: 8.5 },
]
const SPOKES = Array.from({ length: 14 }, (_, i) => (i * 360) / 14)
const TYRE_RADIUS = 0.093
const APPROACH = 0.55

type TrikeProps = { src: StaticImageData; alt: string }

/** Le triporteur roule jusqu'à sa place au défilement, roues comprises. */
export const Trike = ({ src, alt }: TrikeProps) => {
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
          .fromTo('[data-wheel]', { rotation: turn }, { rotation: 0, svgOrigin: '0 0' }, 0)
      })
    },
    { scope: root },
  )

  return (
    <div ref={root} className="relative size-full">
      <div data-body className="relative size-full">
        <Image src={src} alt={alt} fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-contain" />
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
        </svg>
      </div>
    </div>
  )
}
