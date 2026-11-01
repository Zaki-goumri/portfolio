"use client"

import { useEffect, useState } from "react"
import { useCrowHunt } from "./crow-hunt"
import { Mangekyo } from "./icons"

const SECRET = "itachi"

export function Tsukuyomi() {
  const [active, setActive] = useState(false)
  const { awakened } = useCrowHunt()
  const [toast, setToast] = useState(false)

  useEffect(() => {
    let buffer = ""
    const onKey = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement
      if (target.closest("input, textarea, select")) return
      buffer = (buffer + e.key.toLowerCase()).slice(-SECRET.length)
      if (buffer === SECRET) {
        setActive(true)
        setTimeout(() => setActive(false), 3200)
      }
    }
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [])

  useEffect(() => {
    if (!awakened) return
    setToast(true)
    const t = setTimeout(() => setToast(false), 4000)
    return () => clearTimeout(t)
  }, [awakened])

  return (
    <>
      {active && (
        <div className="fixed inset-0 z-[100] tsukuyomi flex flex-col items-center justify-center gap-6 text-center p-6">
          <div className="w-40 h-40 rounded-full bg-black shadow-[0_0_80px_20px_rgba(0,0,0,0.6)]" />
          <p className="font-brush text-4xl md:text-6xl text-black">Tsukuyomi</p>
          <p className="text-black/80 max-w-md">You just spent 72 hours in my world. In yours, it was 3 seconds.</p>
        </div>
      )}
      {toast && (
        <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 flex items-center gap-3 rounded-lg border border-blood-500 bg-black px-4 py-3 text-sm text-paper-400 animate-fade-in">
          <Mangekyo className="w-8 h-8 spin-slow" />
          <span>
            All crows found. <span className="text-blood-500 font-bold">Mangekyō Sharingan awakened.</span>
          </span>
        </div>
      )}
    </>
  )
}
