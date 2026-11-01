"use client"

import { createContext, useCallback, useContext, useState } from "react"
import { Crow } from "./icons"

export const TOTAL_CROWS = 3

type CrowHunt = { found: string[]; catchCrow: (id: string) => void; awakened: boolean }

const CrowHuntContext = createContext<CrowHunt>({ found: [], catchCrow: () => {}, awakened: false })

export function CrowHuntProvider({ children }: { children: React.ReactNode }) {
  const [found, setFound] = useState<string[]>([])
  const catchCrow = useCallback((id: string) => {
    setFound((prev) => (prev.includes(id) ? prev : [...prev, id]))
  }, [])
  return (
    <CrowHuntContext.Provider value={{ found, catchCrow, awakened: found.length >= TOTAL_CROWS }}>
      {children}
    </CrowHuntContext.Provider>
  )
}

export function useCrowHunt() {
  return useContext(CrowHuntContext)
}

export function HiddenCrow({ id, className = "" }: { id: string; className?: string }) {
  const { found, catchCrow } = useCrowHunt()
  const caught = found.includes(id)
  return (
    <button
      type="button"
      aria-label="A crow is watching"
      title="A crow is watching..."
      onClick={() => catchCrow(id)}
      disabled={caught}
      className={`absolute z-10 text-ink-600 hover:text-crimson-400 transition-colors ${caught ? "crow-flee pointer-events-none" : "crow-idle"} ${className}`}
    >
      <Crow className="w-6 h-3" />
    </button>
  )
}
