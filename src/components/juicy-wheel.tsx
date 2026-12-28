'use client'

import Image from 'next/image'
import { useRef } from 'react'
import snow from '@/assets/Insta1.jpg'
import muggler from '@/assets/Insta2.jpg'
import valDeReuil from '@/assets/Insta3.jpg'
import comedyClub from '@/assets/Insta4.jpg'
import { gsap, MOTION_OK, useGSAP } from '@/lib/gsap'

const QUARTERS = [
  { src: snow, alt: 'Snowpark', shape: 'rounded-tl-full', x: -14, y: -14 },
  { src: muggler, alt: 'Muggler', shape: 'rounded-tr-full', x: 14, y: -14 },
  { src: valDeReuil, alt: 'Val-de-Reuil', shape: 'rounded-bl-full', x: -14, y: 14 },
  { src: comedyClub, alt: 'Jamel Comedy Club', shape: 'rounded-br-full', x: 14, y: 14 },
]

/** Quatre réalisations du studio, dont les quartiers se rejoignent pour former la roue. */
export const JuicyWheel = () => {
  const root = useRef<HTMLAnchorElement>(null)

  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      mm.add(MOTION_OK, () => {
        gsap.from('[data-quarter]', {
          xPercent: (i) => QUARTERS[i]?.x ?? 0,
          yPercent: (i) => QUARTERS[i]?.y ?? 0,
          rotation: -25,
          ease: 'none',
          scrollTrigger: { trigger: root.current, start: 'top 95%', end: 'center 55%', scrub: 0.8 },
        })
      })
    },
    { scope: root },
  )

  return (
    <a
      ref={root}
      href="https://www.instagram.com/juicy_creation/?hl=fr"
      target="_blank"
      rel="noreferrer"
      aria-label="Découvrir les réalisations de Juicy Creation sur Instagram"
      className="mx-auto grid aspect-square w-full max-w-lg grid-cols-2 rounded-full"
    >
      {QUARTERS.map(({ src, alt, shape }) => (
        <div key={alt} data-quarter className={`relative overflow-hidden ${shape}`}>
          <Image src={src} alt={alt} fill sizes="(min-width: 1024px) 256px, 50vw" className="object-cover" />
        </div>
      ))}
    </a>
  )
}
