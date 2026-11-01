"use client"

import { useEffect, useState } from "react"
import { ExternalLink } from "lucide-react"

type Article = {
  id: number
  title: string
  description: string
  url: string
  tag_list: string[]
  readable_publish_date: string
  reading_time_minutes?: number
}

export function Scrolls() {
  const [articles, setArticles] = useState<Article[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetch("https://dev.to/api/articles?username=zakigoumri")
      .then((r) => r.json())
      .then((data: Article[]) => setArticles(data.filter((a) => !a.description.includes("A post by Zaki-goumri"))))
      .catch(() => setArticles([]))
      .finally(() => setLoading(false))
  }, [])

  if (loading) {
    return <p className="text-ink-300 text-sm">Unrolling scrolls<span className="terminal-cursor">_</span></p>
  }

  if (articles.length === 0) {
    return <p className="text-ink-300 text-sm">No scrolls found right now. Check dev.to/zakigoumri.</p>
  }

  return (
    <div className="grid gap-5 md:grid-cols-2">
      {articles.map((a, i) => (
        <a
          key={a.id}
          href={a.url}
          target="_blank"
          rel="noopener noreferrer"
          className="scroll-card group relative block rounded-lg border border-crimson-500/30 bg-ink-900/60 p-5 pl-8 hover:border-crimson-400 transition-colors"
        >
          <div className="flex items-center justify-between text-xs text-ink-300 mb-2">
            <span>
              Scroll {String(i + 1).padStart(2, "0")} · {a.readable_publish_date}
            </span>
            {a.reading_time_minutes ? <span>{a.reading_time_minutes} min</span> : null}
          </div>
          <h3 className="text-paper-400 font-bold leading-snug group-hover:text-crimson-400 transition-colors">
            {a.title}
          </h3>
          <p className="mt-2 text-sm text-ink-200 line-clamp-3">{a.description}</p>
          <div className="mt-3 flex flex-wrap items-center gap-2">
            {a.tag_list.slice(0, 4).map((t) => (
              <span key={t} className="text-[11px] text-crimson-400">
                #{t}
              </span>
            ))}
            <ExternalLink className="ml-auto w-4 h-4 text-ink-400 group-hover:text-crimson-400" />
          </div>
        </a>
      ))}
    </div>
  )
}
