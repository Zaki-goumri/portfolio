"use client"

import { useEffect, useState } from "react"
import { chapters } from "@/lib/portfolio-data"
import { Crow, Mangekyo, Sharingan } from "./icons"
import { TOTAL_CROWS, useCrowHunt } from "./crow-hunt"

export function Nav() {
  const [active, setActive] = useState("origin")
  const [scroll, setScroll] = useState(0)
  const { found, awakened } = useCrowHunt()

  useEffect(() => {
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight
      setScroll(max > 0 ? window.scrollY / max : 0)
    }
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => e.isIntersecting && setActive(e.target.id))
      },
      { rootMargin: "-45% 0px -50% 0px" },
    )
    chapters.forEach((c) => {
      const el = document.getElementById(c.id)
      if (el) observer.observe(el)
    })
    return () => observer.disconnect()
  }, [])

  const Eye = awakened ? Mangekyo : Sharingan

  return (
    <header className="sticky top-0 z-40 border-b border-crimson-500/20 bg-black/80 backdrop-blur">
      <div className="max-w-6xl mx-auto flex items-center gap-4 px-4 h-14">
        <a href="#origin" className="flex items-center gap-2 shrink-0" aria-label="Back to top">
          <Eye className="w-7 h-7" style={{ transform: `rotate(${scroll * 720}deg)` }} />
          <span className="font-brush text-xl text-crimson-400">ZG</span>
        </a>
        <nav className="flex-1 overflow-x-auto no-scrollbar">
          <ul className="flex gap-1 text-xs md:text-sm whitespace-nowrap">
            {chapters.map((c) => (
              <li key={c.id}>
                <a
                  href={`#${c.id}`}
                  className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded transition-colors ${
                    active === c.id ? "bg-crimson-500/15 text-crimson-400" : "text-ink-300 hover:text-crimson-300"
                  }`}
                >
                  <span className="font-serif text-crimson-500">{c.kanji}</span>
                  {c.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div
          className={`hidden sm:flex items-center gap-1.5 text-xs shrink-0 ${awakened ? "text-blood-500" : "text-ink-400"}`}
          title={awakened ? "Mangekyō awakened" : "Find the hidden crows"}
        >
          <Crow className="w-5 h-2.5" />
          {found.length}/{TOTAL_CROWS}
        </div>
      </div>
      <div className="h-0.5 bg-crimson-500 origin-left" style={{ transform: `scaleX(${scroll})` }} />
    </header>
  )
}
