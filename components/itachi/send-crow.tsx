"use client"

import { useState } from "react"
import { Send } from "lucide-react"
import { profile } from "@/lib/portfolio-data"
import { Crow } from "./icons"

const topics = ["A job / mission offer", "Freelance project", "Collaboration", "Just saying hi"]

const formspreeUrl = "https://formspree.io/f/xppdewgz"

type Status = "idle" | "sending" | "sent" | "error"

export function SendCrow() {
  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [topic, setTopic] = useState(topics[0])
  const [message, setMessage] = useState("")
  const [status, setStatus] = useState<Status>("idle")

  const subject = `[Portfolio] ${topic}${name ? ` · ${name}` : ""}`

  const openMailApp = () => {
    window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(message)}`
  }

  const submit = async (e: React.FormEvent) => {
    e.preventDefault()
    setStatus("sending")
    try {
      const response = await fetch(formspreeUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          _subject: subject,
          name,
          email,
          topic,
          message,
        }),
      })
      if (!response.ok) throw new Error(`Formspree returned ${response.status}`)

      setStatus("sent")
      setName("")
      setEmail("")
      setMessage("")
      setTimeout(() => setStatus("idle"), 4000)
    } catch {
      setStatus("error")
    }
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
          <span>Your email</span>
          <input
            type="email"
            className={field}
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="shisui@uchiha.clan"
            required
          />
        </label>
      </div>
      <label className="block space-y-1.5 text-sm text-ink-200">
        <span>Topic</span>
        <select className={field} value={topic} onChange={(e) => setTopic(e.target.value)}>
          {topics.map((t) => (
            <option key={t}>{t}</option>
          ))}
        </select>
      </label>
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
      <div className="flex flex-wrap items-center gap-4">
        <button
          type="submit"
          disabled={status === "sending"}
          className="inline-flex items-center gap-2 rounded-md bg-crimson-500 px-5 py-2.5 font-bold text-black hover:bg-crimson-400 transition-colors disabled:opacity-60 disabled:cursor-wait"
        >
          <Send className="w-4 h-4" />
          {status === "sending" ? "Sending..." : "Send the crow"}
        </button>
        {status === "sent" && <span className="text-sm text-ink-200">The crow is on its way. I'll reply soon.</span>}
        {status === "error" && (
          <span className="text-sm text-crimson-400">
            The crow got lost.{" "}
            <button type="button" onClick={openMailApp} className="underline hover:text-crimson-300">
              Email me directly
            </button>
          </span>
        )}
      </div>
      {status === "sent" && (
        <span className="pointer-events-none absolute bottom-6 left-40 text-ink-700 crow-send">
          <Crow className="w-10 h-5" />
        </span>
      )}
    </form>
  )
}
