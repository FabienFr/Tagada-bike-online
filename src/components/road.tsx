'use client'

import Image from 'next/image'
import { useRef } from 'react'
import road1 from '@/assets/road/road-1.jpg'
import road2 from '@/assets/road/road-2.jpg'
import road3 from '@/assets/road/road-3.jpg'
import road4 from '@/assets/road/road-4.jpg'
import road5 from '@/assets/road/road-5.jpg'
import road6 from '@/assets/road/road-6.jpg'
import road7 from '@/assets/road/road-7.jpg'
import road8 from '@/assets/road/road-8.jpg'
import { contact } from '@/lib/content'
import { gsap, MOTION_OK, ScrollTrigger, useGSAP } from '@/lib/gsap'

const PHOTOS = [road1, road2, road3, road4, road5, road6, road7, road8]

/** Les références défilent, et accélèrent avec la vitesse de défilement de la page. */
export const Road = () => {
  const root = useRef<HTMLAnchorElement>(null)

  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      mm.add(MOTION_OK, () => {
        const ride = gsap.to('[data-track]', { xPercent: -50, duration: 40, ease: 'none', repeat: -1 })
        const settle = gsap.to(ride, { timeScale: 1, duration: 1.2, ease: 'power2.out', paused: true })
        let held = false
        ScrollTrigger.create({
          trigger: root.current,
          start: 'top bottom',
          end: 'bottom top',
          onToggle: ({ isActive }) => ride.paused(!isActive || held),
          onUpdate: (self) => {
            ride.timeScale(1 + Math.min(7, Math.abs(self.getVelocity()) / 350))
            settle.invalidate().restart()
          },
        })
        const hold = () => ride.paused((held = true))
        const release = () => ride.paused((held = false))
        const element = root.current
        element?.addEventListener('pointerenter', hold)
        element?.addEventListener('pointerleave', release)
        element?.addEventListener('focus', hold)
        element?.addEventListener('blur', release)
        return () => {
          element?.removeEventListener('pointerenter', hold)
          element?.removeEventListener('pointerleave', release)
          element?.removeEventListener('focus', hold)
          element?.removeEventListener('blur', release)
        }
      })
    },
    { scope: root },
  )

  return (
    <a
      ref={root}
      href={contact.instagram}
      target="_blank"
      rel="noreferrer"
      aria-label="Voir nos triporteurs en action sur Instagram"
      className="relative block overflow-hidden motion-reduce:overflow-x-auto"
    >
      <div data-track className="flex w-max">
        {[...PHOTOS, ...PHOTOS].map((photo, i) => (
          <Image key={i} src={photo} alt="" sizes="320px" className="mr-3 size-56 md:size-80" />
        ))}
      </div>
    </a>
  )
}
