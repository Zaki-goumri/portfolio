"use client"

import { useState } from "react"
import { Send } from "lucide-react"
import { profile } from "@/lib/portfolio-data"
import { Crow } from "./icons"

const topics = ["A job / mission offer", "Freelance project", "Collaboration", "Just saying hi"]

export function SendCrow() {
  const [name, setName] = useState("")
  const [topic, setTopic] = useState(topics[0])
  const [message, setMessage] = useState("")
  const [sent, setSent] = useState(false)

  const submit = (e: React.FormEvent) => {
    e.preventDefault()
    const subject = encodeURIComponent(`[Portfolio] ${topic}${name ? ` · ${name}` : ""}`)
    const body = encodeURIComponent(message)
    setSent(true)
    setTimeout(() => {
      window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`
    }, 900)
    setTimeout(() => setSent(false), 2400)
  }

  const field =
    "w-full rounded-md border border-ink-600 bg-black/60 px-3 py-2 text-paper-400 placeholder:text-ink-400 focus:outline-none focus:border-crimson-400"

  return (
    <form onSubmit={submit} className="relative space-y-4 rounded-xl border border-crimson-500/30 bg-ink-900/60 p-6">
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="space-y-1.5 text-sm text-ink-200">
          <span>Your name</span>
          <input className={field} value={name} onChange={(e) => setName(e.target.value)} placeholder="Shisui" />
        </label>
        <label className="space-y-1.5 text-sm text-ink-200">
          <span>Topic</span>
          <select className={field} value={topic} onChange={(e) => setTopic(e.target.value)}>
            {topics.map((t) => (
              <option key={t}>{t}</option>
            ))}
          </select>
        </label>
      </div>
      <label className="block space-y-1.5 text-sm text-ink-200">
        <span>Message</span>
        <textarea
          className={`${field} min-h-[130px] resize-y`}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Tell me about the mission..."
          required
        />
      </label>
      <button
        type="submit"
        className="inline-flex items-center gap-2 rounded-md bg-crimson-500 px-5 py-2.5 font-bold text-black hover:bg-crimson-400 transition-colors"
      >
        <Send className="w-4 h-4" />
        Send the crow
      </button>
      {sent && (
        <span className="pointer-events-none absolute bottom-6 left-40 text-ink-700 crow-send">
          <Crow className="w-10 h-5" />
        </span>
      )}
    </form>
  )
}
