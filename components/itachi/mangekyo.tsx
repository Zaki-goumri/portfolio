type EyeProps = { className?: string; style?: React.CSSProperties }

export const mangekyoEyes = [
  { id: "itachi", name: "Itachi" },
  { id: "sasuke", name: "Sasuke" },
  { id: "obito", name: "Obito" },
  { id: "madara", name: "Madara" },
  { id: "shisui", name: "Shisui" },
] as const

export type MangekyoId = (typeof mangekyoEyes)[number]["id"]

const shapes: Record<MangekyoId, React.ReactNode> = {
  itachi: (
    <>
      <circle cx="50" cy="50" r="47" fill="#eb143d" stroke="#0d0b10" strokeWidth="5" />
      <circle cx="50" cy="50" r="30" fill="#0d0b10" />
      <g transform="rotate(0 50 50)">
        <path d="M50 50 C 58 30, 76 18, 94 40 C 80 32, 66 38, 58 52 Z" fill="#0d0b10" />
        <path d="M50 30 C 56 36, 58 44, 54 48 C 52 42, 48 38, 42 36 Z" fill="#eb143d" />
      </g>
      <g transform="rotate(120 50 50)">
        <path d="M50 50 C 58 30, 76 18, 94 40 C 80 32, 66 38, 58 52 Z" fill="#0d0b10" />
        <path d="M50 30 C 56 36, 58 44, 54 48 C 52 42, 48 38, 42 36 Z" fill="#eb143d" />
      </g>
      <g transform="rotate(240 50 50)">
        <path d="M50 50 C 58 30, 76 18, 94 40 C 80 32, 66 38, 58 52 Z" fill="#0d0b10" />
        <path d="M50 30 C 56 36, 58 44, 54 48 C 52 42, 48 38, 42 36 Z" fill="#eb143d" />
      </g>
      <circle cx="50" cy="50" r="6" fill="#eb143d" />
    </>
  ),
  sasuke: (
    <>
      <circle cx="50" cy="50" r="47" fill="#eb143d" stroke="#0d0b10" strokeWidth="5" />
      <path
        d="M37.9 43.0 Q39.7 21.8 50.0 6.0 Q65.6 34.4 62.1 43.0 Q79.5 55.2 88.1 72.0 Q55.7 71.3 50.0 64.0 Q30.7 73.0 11.9 72.0 Q28.7 44.3 37.9 43.0 Z"
        fill="#0d0b10"
      />
      <circle cx="50" cy="50" r="9" fill="#eb143d" />
      <circle cx="50" cy="50" r="4.5" fill="#0d0b10" />
    </>
  ),
  obito: (
    <>
      <circle cx="50" cy="50" r="47" fill="#eb143d" stroke="#0d0b10" strokeWidth="5" />
      <path d="M57.3 46.6 Q95.8 46.0 53.7 91.8 Q80.1 60.9 56.9 54.0 Z" fill="#0d0b10" />
      <path d="M49.3 58.0 Q30.6 91.7 11.9 32.3 Q25.5 70.6 43.1 54.0 Z" fill="#0d0b10" />
      <path d="M43.4 45.4 Q23.6 12.3 84.4 25.9 Q44.4 18.5 50.0 42.0 Z" fill="#0d0b10" />
      <circle cx="50" cy="50" r="10" fill="#0d0b10" />
    </>
  ),
  madara: (
    <>
      <circle cx="50" cy="50" r="47" fill="#eb143d" stroke="#0d0b10" strokeWidth="5" />
      <circle cx="50" cy="50" r="24" fill="none" stroke="#0d0b10" strokeWidth="4" />
      <g transform="rotate(0 50 50)">
        <ellipse cx="50" cy="30" rx="8" ry="17" fill="#0d0b10" />
        <line x1="50" y1="17" x2="50" y2="42" stroke="#eb143d" strokeWidth="2" />
      </g>
      <g transform="rotate(120 50 50)">
        <ellipse cx="50" cy="30" rx="8" ry="17" fill="#0d0b10" />
        <line x1="50" y1="17" x2="50" y2="42" stroke="#eb143d" strokeWidth="2" />
      </g>
      <g transform="rotate(240 50 50)">
        <ellipse cx="50" cy="30" rx="8" ry="17" fill="#0d0b10" />
        <line x1="50" y1="17" x2="50" y2="42" stroke="#eb143d" strokeWidth="2" />
      </g>
      <circle cx="50" cy="50" r="8" fill="#0d0b10" />
    </>
  ),
  shisui: (
    <>
      <circle cx="50" cy="50" r="47" fill="#eb143d" stroke="#0d0b10" strokeWidth="5" />
      <circle cx="50" cy="50" r="22" fill="#0d0b10" />
      <path d="M50 50 C 56 30, 74 18, 92 34 C 76 30, 64 38, 58 54 Z" fill="#0d0b10" transform="rotate(0 50 50)" />
      <path d="M50 50 C 56 30, 74 18, 92 34 C 76 30, 64 38, 58 54 Z" fill="#0d0b10" transform="rotate(90 50 50)" />
      <path d="M50 50 C 56 30, 74 18, 92 34 C 76 30, 64 38, 58 54 Z" fill="#0d0b10" transform="rotate(180 50 50)" />
      <path d="M50 50 C 56 30, 74 18, 92 34 C 76 30, 64 38, 58 54 Z" fill="#0d0b10" transform="rotate(270 50 50)" />
      <circle cx="50" cy="50" r="6" fill="#eb143d" />
    </>
  ),
}

export function MangekyoEye({ id, className, style }: EyeProps & { id: MangekyoId }) {
  return (
    <svg viewBox="0 0 100 100" className={className} style={style} aria-hidden="true">
      {shapes[id]}
    </svg>
  )
}

export function ZakiEye({ className, style }: EyeProps) {
  return (
    <svg viewBox="0 0 100 100" className={className} style={style} aria-hidden="true">
      <circle cx="50" cy="50" r="47" fill="#eb143d" stroke="#0d0b10" strokeWidth="5" />
      <circle cx="50" cy="50" r="40" fill="none" stroke="#0d0b10" strokeWidth="1" opacity="0.5" />
      {[0, 120, 240].map((a) => (
        <g key={a} transform={`rotate(${a} 50 50)`}>
          <path d="M50 50 C 52 34, 62 14, 88 12 C 72 22, 64 36, 60 56 Z" fill="#0d0b10" />
          <path
            d="M54 44 C 58 32, 66 22, 80 17"
            fill="none"
            stroke="#eb143d"
            strokeWidth="1.3"
            strokeLinecap="round"
          />
        </g>
      ))}
      <circle cx="50" cy="50" r="13" fill="#0d0b10" />
      <circle cx="50" cy="50" r="6.5" fill="none" stroke="#eb143d" strokeWidth="1.6" />
      <circle cx="50" cy="50" r="2.5" fill="#eb143d" />
    </svg>
  )
}
