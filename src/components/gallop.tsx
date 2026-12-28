const ARCHES = [
  'M25.88,47.08,0,46.85C.23,21,21.05,0,46.42,0s46.2,21,46.43,46.85L67,47.07c-.1-11.68-9.32-21.19-20.55-21.19S26,35.39,25.88,47.08',
  'M92.86,47.08,67,46.85C67.21,21,88,0,113.4,0s46.2,21,46.43,46.85L134,47.07c-.1-11.68-9.32-21.19-20.55-21.19S93,35.39,92.86,47.08',
  'M159.84,47.08,134,46.85C134.19,21,155,0,180.38,0V25.88c-11.22,0-20.44,9.51-20.54,21.2',
]

/** Les trois arches du logo, qui rebondissent au rythme « ta-ga-da ». */
export const Gallop = ({ className = '' }: { className?: string }) => (
  <svg viewBox="0 0 180.38 47.08" aria-hidden className={`overflow-visible fill-pink ${className}`}>
    {ARCHES.map((arch, i) => (
      <path key={arch} d={arch} className="animate-hop [transform-box:fill-box]" style={{ animationDelay: `${i * 0.16}s` }} />
    ))}
  </svg>
)
