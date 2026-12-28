'use client'

import { useEffect, useRef, useState } from 'react'

export const HeroVideo = () => {
  const video = useRef<HTMLVideoElement>(null)
  const [playing, setPlaying] = useState(true)

  useEffect(() => {
    const element = video.current
    if (!element) return
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) element.pause()
    // Lecture refusée (économie d'énergie) : l'affiche reste visible, le bouton relance.
    else element.play().catch(() => setPlaying(false))
    setPlaying(!element.paused)
  }, [])

  const toggle = () => {
    const element = video.current
    if (!element) return
    if (element.paused) element.play().catch(() => setPlaying(false))
    else element.pause()
  }

  return (
    <>
      <video
        ref={video}
        autoPlay
        muted
        loop
        playsInline
        poster="/video/hero-poster.jpg"
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        aria-label="Triporteurs Tagada Bike en action dans les rues de Paris"
        className="absolute inset-0 size-full object-cover"
      >
        <source src="/video/hero-mobile.mp4" type="video/mp4" media="(max-width: 767px)" />
        <source src="/video/hero.mp4" type="video/mp4" />
      </video>
      <button
        type="button"
        onClick={toggle}
        aria-label={playing ? 'Mettre la vidéo en pause' : 'Lire la vidéo'}
        className="absolute right-4 bottom-4 z-20 grid size-12 cursor-pointer place-items-center bg-white text-pink transition-colors hover:bg-yellow hover:text-ink"
      >
        <svg viewBox="0 0 24 24" aria-hidden className="size-5 fill-current">
          <path d={playing ? 'M6 4h4v16H6zM14 4h4v16h-4z' : 'M7 4l13 8-13 8z'} />
        </svg>
      </button>
    </>
  )
}
