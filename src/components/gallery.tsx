'use client'

import Image from 'next/image'
import { type PointerEvent, useRef, useState } from 'react'
import { Trike } from '@/components/trike'
import type { Mount } from '@/lib/content'

// La photo suivante s'ouvre par la forme de la casaque.
const SWIPE = 40
const OPEN = { star: 'animate-star-open', dot: 'animate-dot-open', diamond: 'animate-diamond-open' } as const
const CLOSE = { star: 'animate-star-close', dot: 'animate-dot-close', diamond: 'animate-diamond-close' } as const

export const Gallery = ({ mount }: { mount: Mount }) => {
  const slides = mount.trike ? [mount.trike.src, ...mount.photos] : mount.photos
  const [{ index, previous }, setView] = useState<{ index: number; previous: number | null }>({ index: 0, previous: null })
  const swipeStart = useRef<number | null>(null)

  const show = (next: number) => {
    const target = (next + slides.length) % slides.length
    setView((view) => (view.index === target ? view : { index: target, previous: view.index }))
  }

  const onPointerUp = (event: PointerEvent) => {
    if (swipeStart.current === null) return
    const travel = event.clientX - swipeStart.current
    swipeStart.current = null
    if (Math.abs(travel) > SWIPE) show(index + (travel < 0 ? 1 : -1))
  }

  const isTrike = (slide: number) => !!mount.trike && slide === 0

  const stateOf = (slide: number) => {
    if (slide === index) return isTrike(slide) || previous === null ? 'z-0' : `z-20 ${OPEN[mount.silk.shape]}`
    if (slide === previous) return isTrike(index) ? `z-20 ${CLOSE[mount.silk.shape]}` : 'z-10'
    return 'invisible'
  }

  return (
    <div>
      <div
        className="relative aspect-square touch-pan-y select-none"
        onPointerDown={(event) => (swipeStart.current = event.clientX)}
        onPointerUp={onPointerUp}
        onPointerCancel={() => (swipeStart.current = null)}
      >
        {slides.map((slide, i) => (
          <div key={slide.src} aria-hidden={i !== index} className={`absolute inset-0 ${stateOf(i)}`}>
            {i === 0 && mount.trike ? (
              <Trike trike={mount.trike} silk={mount.silk} alt={`Triporteur ${mount.name}, vue de profil`} />
            ) : (
              <Image
                src={slide}
                alt={`Triporteur ${mount.name}, photo ${mount.trike ? i : i + 1}`}
                fill
                draggable={false}
                sizes="(min-width: 1024px) 50vw, 100vw"
                className="object-cover"
              />
            )}
          </div>
        ))}
      </div>
      <div className="relative z-30 mt-4 flex justify-center gap-3">
        {slides.map((slide, i) => (
          <button
            key={slide.src}
            type="button"
            onClick={() => show(i)}
            aria-pressed={i === index}
            aria-label={`${mount.name} : ${isTrike(i) ? 'voir le modèle' : `voir la photo ${mount.trike ? i : i + 1}`}`}
            className="relative size-16 cursor-pointer overflow-hidden bg-white transition-transform duration-300 ease-gallop after:absolute after:inset-0 after:border-pink after:transition-[border-width] after:duration-200 hover:-translate-y-1 aria-pressed:after:border-4 sm:size-20"
          >
            <Image src={slide} alt="" fill sizes="80px" className="object-cover" />
          </button>
        ))}
      </div>
    </div>
  )
}
