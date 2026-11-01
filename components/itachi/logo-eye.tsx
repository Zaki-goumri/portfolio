"use client"

import { useEffect, useRef, useState } from "react"
import { MangekyoEye, ZakiEye, mangekyoEyes, type MangekyoId } from "./mangekyo"

const MIN_WAIT = 5000
const MAX_WAIT = 12000
const HOLD = 2600

export function LogoEye({ rotation, awakened }: { rotation: number; awakened: boolean }) {
  const [eye, setEye] = useState<MangekyoId>("itachi")
  const [active, setActive] = useState(false)
  const last = useRef<MangekyoId | null>(null)

  useEffect(() => {
    if (awakened) return
    let timer: ReturnType<typeof setTimeout>
    const schedule = () => {
      timer = setTimeout(() => {
        const options = mangekyoEyes.filter((e) => e.id !== last.current)
        const pick = options[Math.floor(Math.random() * options.length)].id
        last.current = pick
        setEye(pick)
        setActive(true)
        timer = setTimeout(() => {
          setActive(false)
          schedule()
        }, HOLD)
      }, MIN_WAIT + Math.random() * (MAX_WAIT - MIN_WAIT))
    }
    schedule()
    return () => clearTimeout(timer)
  }, [awakened])

  const showing = awakened || active
  const current = awakened ? "itachi" : eye
  const name = mangekyoEyes.find((e) => e.id === current)?.name

  return (
    <span className="flex items-center gap-2">
      <span className="relative block w-7 h-7" style={{ transform: `rotate(${rotation}deg)` }}>
        <ZakiEye
          className={`absolute inset-0 w-full h-full transition-all duration-500 ${showing ? "opacity-0 scale-50 rotate-180" : "opacity-100"}`}
        />
        <MangekyoEye
          id={current}
          className={`absolute inset-0 w-full h-full transition-all duration-500 ${showing ? "opacity-100 scale-100 eye-flash" : "opacity-0 scale-150 -rotate-180"}`}
        />
      </span>
      <span className="relative block w-16 h-7 font-brush">
        <span
          className={`absolute inset-y-0 left-0 flex items-center text-xl text-crimson-400 transition-opacity duration-500 ${showing ? "opacity-0" : "opacity-100"}`}
        >
          ZG
        </span>
        <span
          className={`absolute inset-y-0 left-0 flex items-center text-base text-blood-500 transition-opacity duration-500 ${showing ? "opacity-100" : "opacity-0"}`}
        >
          {name}
        </span>
      </span>
    </span>
  )
}
