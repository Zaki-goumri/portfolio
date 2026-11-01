"use client"

import { useRef, useState } from "react"
import { ninjaRank } from "@/lib/portfolio-data"
import { Crow, Sharingan } from "./icons"

type Flyer = { id: number; dx: number; dy: number; r: number; delay: number; size: number }

export function HeroCard() {
  const cardRef = useRef<HTMLDivElement>(null)
  const [tilt, setTilt] = useState({ x: 0, y: 0 })
  const [flyers, setFlyers] = useState<Flyer[]>([])
  const [vanished, setVanished] = useState(false)
  const [casts, setCasts] = useState(0)

  const onMove = (e: React.PointerEvent) => {
    const rect = cardRef.current?.getBoundingClientRect()
    if (!rect) return
    const px = (e.clientX - rect.left) / rect.width - 0.5
    const py = (e.clientY - rect.top) / rect.height - 0.5
    setTilt({ x: -py * 14, y: px * 14 })
  }

  const castJutsu = () => {
    if (vanished) return
    const batch = Array.from({ length: 14 }, (_, i) => ({
      id: Date.now() + i,
      dx: (Math.random() - 0.5) * 520,
      dy: -120 - Math.random() * 320,
      r: (Math.random() - 0.5) * 50,
      delay: Math.random() * 180,
      size: 18 + Math.random() * 22,
    }))
    setFlyers(batch)
    setVanished(true)
    setCasts((c) => c + 1)
    setTimeout(() => setVanished(false), 1500)
    setTimeout(() => setFlyers([]), 1900)
  }

  return (
    <div className="relative w-full max-w-sm mx-auto select-none">
      <div
        ref={cardRef}
        onPointerMove={onMove}
        onPointerLeave={() => setTilt({ x: 0, y: 0 })}
        onClick={castJutsu}
        role="button"
        tabIndex={0}
        aria-label="Cast the crow clone jutsu"
        onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && castJutsu()}
        className="relative cursor-pointer rounded-xl border-2 border-crimson-500 bg-crimson-500 overflow-hidden shadow-[8px_8px_0_#0d0b10,8px_8px_0_2px_#d03749] transition-transform duration-200 ease-out"
        style={{ transform: `perspective(800px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)` }}
      >
        <div className="flex items-center justify-between px-3 py-2 bg-black/80 text-[11px] uppercase tracking-widest">
          <span className="text-paper-400">Bingo book</span>
          <span className="text-crimson-400">{ninjaRank.current} · {ninjaRank.level}</span>
        </div>
        <img
          src="/itachi.png"
          alt="Chibi Itachi with a crow on his head"
          className={`w-full aspect-square object-cover transition-all duration-500 ${vanished ? "opacity-0 scale-90 blur-sm" : "opacity-100"}`}
          draggable={false}
        />
        <div className="absolute bottom-12 right-3 font-brush text-2xl text-black rotate-[-8deg] drop-shadow-[2px_2px_0_#fdddc6]">
          {vanished ? "POOF!" : "KAW!"}
        </div>
        <div className="flex items-center gap-2 px-3 py-2 bg-black/80 text-xs text-paper-400">
          <Sharingan className="w-4 h-4 spin-slow" />
          {casts === 0 ? "Click the card. Trust me." : "It was a genjutsu all along."}
        </div>
      </div>
      <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
        {flyers.map((f) => (
          <span
            key={f.id}
            className="absolute text-ink-700 crow-burst"
            style={
              {
                "--dx": `${f.dx}px`,
                "--dy": `${f.dy}px`,
                "--r": `${f.r}deg`,
                animationDelay: `${f.delay}ms`,
              } as React.CSSProperties
            }
          >
            <Crow style={{ width: f.size, height: f.size / 2 }} />
          </span>
        ))}
      </div>
    </div>
  )
}
