type IconProps = { className?: string; style?: React.CSSProperties }

export function Sharingan({ className, style }: IconProps) {
  return (
    <svg viewBox="0 0 100 100" className={className} style={style} aria-hidden="true">
      <circle cx="50" cy="50" r="47" fill="#eb143d" stroke="#0d0b10" strokeWidth="5" />
      <circle cx="50" cy="50" r="28" fill="none" stroke="#0d0b10" strokeWidth="1.5" opacity="0.6" />
      <circle cx="50" cy="50" r="10" fill="#0d0b10" />
      {[0, 120, 240].map((a) => (
        <g key={a} transform={`rotate(${a} 50 50)`}>
          <circle cx="50" cy="22" r="6.5" fill="#0d0b10" />
          <path d="M56 21 Q 66 26 62 38 Q 60 29 50 27 Z" fill="#0d0b10" />
        </g>
      ))}
    </svg>
  )
}

export function Mangekyo({ className, style }: IconProps) {
  return (
    <svg viewBox="0 0 100 100" className={className} style={style} aria-hidden="true">
      <circle cx="50" cy="50" r="47" fill="#eb143d" stroke="#0d0b10" strokeWidth="5" />
      <circle cx="50" cy="50" r="30" fill="#0d0b10" />
      {[0, 120, 240].map((a) => (
        <g key={a} transform={`rotate(${a} 50 50)`}>
          <path d="M50 50 C 58 30, 76 18, 94 40 C 80 32, 66 38, 58 52 Z" fill="#0d0b10" />
          <path d="M50 30 C 56 36, 58 44, 54 48 C 52 42, 48 38, 42 36 Z" fill="#eb143d" />
        </g>
      ))}
      <circle cx="50" cy="50" r="6" fill="#eb143d" />
    </svg>
  )
}

export function Crow({ className, style }: IconProps) {
  return (
    <svg viewBox="0 0 32 16" className={className} style={style} aria-hidden="true">
      <path d="M0 6 Q 8 -1 16 8 Q 24 -1 32 6 Q 24 3 17 12 L 16 14 L 15 12 Q 8 3 0 6 Z" fill="currentColor" />
    </svg>
  )
}

export function AkatsukiCloud({ className, style }: IconProps) {
  return (
    <svg viewBox="0 0 110 64" className={className} style={style} aria-hidden="true">
      <path
        d="M18 56 a14 14 0 0 1 2 -27 a18 18 0 0 1 31 -12 a17 17 0 0 1 30 4 a14 14 0 0 1 12 26 a10 10 0 0 1 -8 9 Z"
        fill="#d03749"
        stroke="#fdddc6"
        strokeWidth="3"
        strokeLinejoin="round"
      />
    </svg>
  )
}

export function Shuriken({ className, style }: IconProps) {
  return (
    <svg viewBox="0 0 100 100" className={className} style={style} aria-hidden="true">
      <path
        d="M50 2 Q 54 30 62 38 Q 70 46 98 50 Q 70 54 62 62 Q 54 70 50 98 Q 46 70 38 62 Q 30 54 2 50 Q 30 46 38 38 Q 46 30 50 2 Z"
        fill="#314149"
        stroke="#d03749"
        strokeWidth="3"
        strokeLinejoin="round"
      />
      <path d="M50 10 Q 52 32 58 42 L 50 50 Z M90 50 Q 68 52 58 58 L 50 50 Z M50 90 Q 48 68 42 58 L 50 50 Z M10 50 Q 32 48 42 42 L 50 50 Z" fill="#56676f" />
      <circle cx="50" cy="50" r="9" fill="#0d0b10" stroke="#d03749" strokeWidth="3" />
    </svg>
  )
}
