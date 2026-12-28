'use client'

import { type ReactNode, useRef } from 'react'
import { WhatsAppIcon } from '@/components/whatsapp'
import { contact } from '@/lib/content'
import { gsap, MOTION_OK, useGSAP } from '@/lib/gsap'

type Tile = { key: string; mobileOrder?: string; content: ReactNode }

const BIG = 'text-[clamp(1.375rem,2.5cqi,3.25rem)] max-md:text-[clamp(1.25rem,6cqi,2.75rem)] font-bold leading-[1.05] tracking-tight'
const HUGE = 'text-[6.4cqi] max-md:text-[17cqi] font-bold leading-none tracking-tight'
const SMALL = 'text-[clamp(1rem,1.5cqi,2rem)] max-md:text-[4.2cqi] leading-tight text-ink'

const TILES: Tile[] = [
  { key: 'trappes', content: <><span className={BIG}>Trappes d’accès</span><span className={SMALL}>supérieures et latérales</span></> },
  { key: 'coffre', content: <><span className={SMALL}>Coffre XL</span><span className={HUGE}>500<span className="text-[0.5em]"> L</span></span></> },
  { key: 'charge', mobileOrder: 'max-md:order-4', content: <><span className={HUGE}>100<span className="text-[0.5em]"> kg</span></span><span className={SMALL}>de charge utile</span></> },
  { key: 'assistance', mobileOrder: 'max-md:order-3', content: <span className={BIG}>Assistance électrique</span> },
  { key: 'surface', mobileOrder: 'max-md:order-5', content: <><span className={HUGE}>2<span className="text-[0.5em]"> m²</span></span><span className={SMALL}>de surface personnalisable</span></> },
  { key: 'tablettes', mobileOrder: 'max-md:order-6', content: <><span className={BIG}>Tablettes</span><span className={SMALL}>avant et arrière</span></> },
  { key: 'decorations', mobileOrder: 'max-md:order-8', content: <><span className={SMALL}>Large choix de</span><span className={BIG}>décorations et accessoires</span></> },
  { key: 'batterie', mobileOrder: 'max-md:order-7', content: <><span className={BIG}>Batterie</span><span className={SMALL}>Rechargez vos équipements</span></> },
  {
    key: 'dimensions',
    mobileOrder: 'max-md:order-9',
    content: (
      <>
        <span className={SMALL}>Dimensions (cm)</span>
        <span className={`${BIG} grid grid-cols-[auto_auto] gap-x-[0.5em] text-left tabular-nums`}>
          <span>L</span><span>250</span><span>l</span><span>90</span><span>h</span><span>200</span>
        </span>
      </>
    ),
  },
  {
    key: 'envies',
    mobileOrder: 'max-md:order-10',
    content: (
      <>
        <span className={SMALL}>Nous étudions toutes vos envies</span>
        <a href={contact.whatsapp.href} target="_blank" rel="noreferrer" className="mt-2 flex items-center gap-2 bg-yellow px-4 py-3 text-base font-bold text-ink transition-colors hover:bg-white">
          <WhatsAppIcon className="size-5" />
          WhatsApp
        </a>
      </>
    ),
  },
]

export const HitchGrid = () => {
  const root = useRef<HTMLUListElement>(null)

  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      mm.add(MOTION_OK, () => {
        gsap.from('[data-face]', {
          rotationY: -180,
          duration: 1,
          ease: 'power3.out',
          stagger: { each: 0.07, grid: 'auto', from: 'start' },
          scrollTrigger: { trigger: root.current, start: 'top 75%', end: 'bottom top', toggleActions: 'play none none none' },
        })
      })
    },
    { scope: root },
  )

  // Damier : une case sur deux en rose. L'ordre mobile préserve l'alternance sur deux colonnes.
  return (
    <div className="@container">
      <ul ref={root} className="grid grid-cols-2 md:grid-cols-5">
        {TILES.map(({ key, mobileOrder = '', content }, i) => (
          <li key={key} className={`aspect-square perspective-[900px] ${mobileOrder}`}>
            <div
              data-face
              className={`flex size-full flex-col items-center justify-center gap-[0.4em] p-3 text-center backface-hidden ${i % 2 ? 'bg-pink text-white' : 'bg-white text-pink'}`}
            >
              {content}
            </div>
          </li>
        ))}
      </ul>
    </div>
  )
}
