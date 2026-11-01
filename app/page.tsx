import { ArrowRight, Download, ExternalLink, Github, Linkedin, Mail, MapPin, PenTool, Trophy } from "lucide-react"
import { academy, battles, chapters, jutsu, missions, principles, profile, supporting, techniques } from "@/lib/portfolio-data"
import { CrowHuntProvider, HiddenCrow } from "@/components/itachi/crow-hunt"
import { Nav } from "@/components/itachi/nav"
import { HeroCard } from "@/components/itachi/hero-card"
import { Tsukuyomi } from "@/components/itachi/tsukuyomi"
import { MemeBounce } from "@/components/itachi/meme-bounce"
import { Scrolls } from "@/components/itachi/scrolls"
import { SendCrow } from "@/components/itachi/send-crow"
import { AkatsukiCloud, Crow, Sharingan } from "@/components/itachi/icons"

function ChapterHeader({ id, title, intro }: { id: string; title: string; intro: string }) {
  const index = chapters.findIndex((c) => c.id === id)
  const chapter = chapters[index]
  return (
    <div className="mb-10">
      <div className="flex items-center gap-3 text-xs uppercase tracking-[0.3em] text-crimson-400">
        <span className="font-serif text-2xl tracking-normal text-crimson-500">{chapter.kanji}</span>
        Chapter {String(index + 1).padStart(2, "0")} · {chapter.label}
        <span className="h-px flex-1 bg-gradient-to-r from-crimson-500/50 to-transparent" />
      </div>
      <h2 className="mt-3 font-brush text-4xl md:text-5xl text-paper-400">{title}</h2>
      <p className="mt-3 max-w-2xl text-ink-200">{intro}</p>
    </div>
  )
}

function Tag({ children }: { children: React.ReactNode }) {
  return (
    <span className="rounded border border-crimson-500/30 bg-crimson-500/10 px-2 py-0.5 text-xs text-crimson-300">
      {children}
    </span>
  )
}

const rankStyle: Record<string, string> = {
  S: "bg-blood-500 text-black",
  A: "bg-crimson-500 text-black",
  B: "bg-ink-600 text-paper-400",
}

export default function HomePage() {
  return (
    <CrowHuntProvider>
      <div className="min-h-screen bg-black scan-lines">
        <Nav />
        <Tsukuyomi />
        <MemeBounce />

        <main className="max-w-6xl mx-auto px-4">
          <section id="origin" className="relative scroll-mt-20 grid items-center gap-12 py-16 md:py-24 md:grid-cols-[1.2fr_1fr]">
            <div>
              <div className="flex items-center gap-2 text-xs uppercase tracking-[0.3em] text-crimson-400">
                <Sharingan className="w-4 h-4 spin-slow" />
                Chapter 01 · The Origin
              </div>
              <h1 className="mt-5 font-brush text-5xl md:text-7xl leading-[1.05] text-paper-400">
                Zakaria <span className="text-crimson-400 neon-text">Goumri</span>
              </h1>
              <p className="mt-5 text-xl md:text-2xl text-paper-300">
                The backend engineer who sees the bug <span className="text-crimson-400">before</span> it happens.
              </p>
              <p className="mt-5 max-w-xl leading-relaxed text-ink-200">
                Backend Developer with <span className="text-crimson-400">3+ years</span> building scalable services with{" "}
                <span className="text-crimson-400">NestJS, FastAPI, and Go</span>. APIs, background jobs, real-time systems, and
                the DevOps side too: Docker, Kubernetes, and CI/CD on the cloud. I like building things from scratch, like an
                S3-compatible object store and a database engine. 4th-year Computer Systems Engineering student at ESI Sidi Bel
                Abbès, aiming for cloud and AI infrastructure.
              </p>
              <blockquote className="mt-6 border-l-2 border-crimson-500 pl-4 text-sm italic text-ink-300">
                “People live their lives bound by what they accept as correct and true.” I accept only what passes the tests.
              </blockquote>
              <div className="mt-8 flex flex-wrap gap-3">
                <a
                  href="#missions"
                  className="inline-flex items-center gap-2 rounded-md bg-crimson-500 px-5 py-2.5 font-bold text-black hover:bg-crimson-400 transition-colors"
                >
                  Read the missions <ArrowRight className="w-4 h-4" />
                </a>
                <a
                  href={profile.cv}
                  download
                  className="inline-flex items-center gap-2 rounded-md border border-crimson-400 px-5 py-2.5 text-crimson-400 hover:bg-crimson-500/10 transition-colors"
                >
                  <Download className="w-4 h-4" /> Download CV
                </a>
              </div>
              <div className="mt-6 flex items-center gap-4 text-sm text-ink-300">
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="w-4 h-4 text-crimson-400" /> {profile.location}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="h-2 w-2 rounded-full bg-blood-500 animate-pulse" /> Open to missions
                </span>
              </div>
            </div>
            <HeroCard />
            <HiddenCrow id="origin" className="right-2 top-6" />
          </section>

          <section id="jutsu" className="relative scroll-mt-20 py-16">
            <ChapterHeader id="jutsu" title="Jutsu Arsenal" intro="The tools I fight with, sorted by what they do." />
            <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              {jutsu.map((j) => (
                <div
                  key={j.title}
                  className="group rounded-lg border border-crimson-500/25 bg-ink-900/60 p-5 hover:border-crimson-400 hover:-translate-y-1 transition-all"
                >
                  <h3 className="text-lg font-bold text-paper-400">{j.title}</h3>
                  <p className="mt-1 text-sm text-ink-300">{j.tagline}</p>
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {j.skills.map((s) => (
                      <Tag key={s}>{s}</Tag>
                    ))}
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-6 grid gap-5 md:grid-cols-3">
              {[
                { title: "Core principles", items: principles },
                { title: "Frontend (support)", items: supporting.frontend },
                { title: "AI (support)", items: supporting.ai },
              ].map((g) => (
                <div key={g.title} className="rounded-lg border border-ink-700 bg-black/40 p-4">
                  <h4 className="text-xs uppercase tracking-widest text-ink-300">{g.title}</h4>
                  <p className="mt-2 text-sm text-paper-300">{g.items.join(" · ")}</p>
                </div>
              ))}
            </div>
          </section>

          <section id="missions" className="relative scroll-mt-20 py-16">
            <ChapterHeader
              id="missions"
              title="Mission Log"
              intro="Real work, real production. Ranked by difficulty, like any proper mission."
            />
            <ol className="relative border-l border-crimson-500/30 ml-3 space-y-10">
              {missions.map((m) => (
                <li key={m.company + m.period} className="relative pl-8">
                  <span
                    className={`absolute -left-[17px] top-0 flex h-8 w-8 items-center justify-center rounded-full font-brush text-lg ring-4 ring-black ${rankStyle[m.rank]}`}
                  >
                    {m.rank}
                  </span>
                  <div className="rounded-lg border border-crimson-500/25 bg-ink-900/60 p-5 hover:border-crimson-400 transition-colors">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h3 className="text-lg font-bold text-paper-400">
                        {m.title} <span className="text-crimson-400">@ {m.company}</span>
                      </h3>
                      <span className="text-xs text-ink-300">{m.period}</span>
                    </div>
                    <p className="mt-2 flex flex-wrap items-center gap-2 text-xs uppercase tracking-widest text-ink-400">
                      {m.rank}-rank mission · {m.type}
                    </p>
                    <ul className="mt-4 space-y-2 text-sm text-ink-200">
                      {m.achievements.map((a) => (
                        <li key={a} className="flex gap-2">
                          <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rotate-45 bg-crimson-500" />
                          {a}
                        </li>
                      ))}
                    </ul>
                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {m.technologies.map((t) => (
                        <Tag key={t}>{t}</Tag>
                      ))}
                    </div>
                  </div>
                </li>
              ))}
            </ol>
          </section>

          <section id="techniques" className="relative scroll-mt-20 py-16">
            <ChapterHeader
              id="techniques"
              title="Forbidden Techniques"
              intro="Things I built from scratch to understand how they really work inside."
            />
            <div className="grid gap-6 md:grid-cols-2">
              {techniques.map((t) => (
                <article
                  key={t.title}
                  className="group relative overflow-hidden rounded-lg border border-crimson-500/25 bg-ink-900/60 p-6 hover:border-crimson-400 transition-colors"
                >
                  <AkatsukiCloud className="absolute -right-6 -top-4 w-28 opacity-10 group-hover:opacity-25 transition-opacity" />
                  <div className="flex items-center justify-between text-xs text-ink-300">
                    <span className="uppercase tracking-widest">{t.kind}</span>
                    <span>{t.year}</span>
                  </div>
                  <h3 className="mt-2 font-brush text-3xl text-crimson-400">{t.title}</h3>
                  <p className="text-sm text-paper-300">{t.subtitle}</p>
                  <p className="mt-3 text-sm text-ink-200">{t.description}</p>
                  <ul className="mt-4 space-y-1.5 text-sm text-ink-200">
                    {t.highlights.map((h) => (
                      <li key={h} className="flex gap-2">
                        <span className="text-crimson-500">›</span>
                        {h}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {t.technologies.map((x) => (
                      <Tag key={x}>{x}</Tag>
                    ))}
                  </div>
                  <a
                    href={t.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-5 inline-flex items-center gap-2 text-sm text-paper-400 hover:text-crimson-400"
                  >
                    <Github className="w-4 h-4" /> View source <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </article>
              ))}
            </div>
            <HiddenCrow id="techniques" className="left-1/2 bottom-6" />
          </section>

          <section id="battles" className="relative scroll-mt-20 py-16">
            <ChapterHeader id="battles" title="Hackathon Battles" intro="48 hours, no sleep, one MVP. The fights that taught me the most." />
            <div className="grid gap-5 md:grid-cols-2">
              {battles.map((b) => (
                <div key={b.title} className="rounded-lg border border-crimson-500/25 bg-ink-900/60 p-5 hover:border-crimson-400 transition-colors">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <h3 className="text-lg font-bold text-paper-400">{b.title}</h3>
                      <p className="text-xs text-ink-300">
                        {b.event} · {b.date}
                      </p>
                    </div>
                    <span className="inline-flex shrink-0 items-center gap-1 rounded bg-crimson-500/15 px-2 py-1 text-xs text-crimson-400">
                      <Trophy className="w-3.5 h-3.5" /> {b.result}
                    </span>
                  </div>
                  <p className="mt-3 text-sm text-ink-200">{b.description}</p>
                  <ul className="mt-3 space-y-1 text-sm text-ink-200">
                    {b.achievements.map((a) => (
                      <li key={a} className="flex gap-2">
                        <span className="text-crimson-500">›</span>
                        {a}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {b.technologies.map((t) => (
                      <Tag key={t}>{t}</Tag>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section id="scrolls" className="relative scroll-mt-20 py-16">
            <ChapterHeader id="scrolls" title="Secret Scrolls" intro="What I learned, written down so you don't have to learn it the hard way." />
            <Scrolls />
            <a
              href={profile.devto}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex items-center gap-2 text-sm text-crimson-400 hover:text-crimson-300"
            >
              <PenTool className="w-4 h-4" /> All scrolls on dev.to
            </a>
          </section>

          <section id="academy" className="relative scroll-mt-20 py-16">
            <ChapterHeader id="academy" title="The Academy" intro="Where the fundamentals were forged." />
            <div className="grid gap-6 md:grid-cols-[1.4fr_1fr]">
              <div className="rounded-lg border border-crimson-500/25 bg-ink-900/60 p-6">
                <p className="text-xs uppercase tracking-widest text-ink-300">{academy.period}</p>
                <h3 className="mt-2 text-xl font-bold text-paper-400">{academy.institution}</h3>
                <p className="text-crimson-400">{academy.degree}</p>
                <p className="mt-1 text-sm text-ink-300">{academy.location}</p>
                <div className="mt-5 flex flex-wrap gap-1.5">
                  {academy.coursework.map((c) => (
                    <Tag key={c}>{c}</Tag>
                  ))}
                </div>
              </div>
              <div className="rounded-lg border border-crimson-500/25 bg-ink-900/60 p-6">
                <h3 className="text-xs uppercase tracking-widest text-ink-300">Languages</h3>
                <div className="mt-4 space-y-4">
                  {academy.languages.map((l) => (
                    <div key={l.language}>
                      <div className="flex justify-between text-sm">
                        <span className="text-paper-400">{l.language}</span>
                        <span className="text-ink-300">{l.level}</span>
                      </div>
                      <div className="mt-1.5 h-1.5 rounded-full bg-ink-800">
                        <div className="h-full rounded-full bg-crimson-500" style={{ width: `${l.proficiency}%` }} />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
            <HiddenCrow id="academy" className="right-4 top-20" />
          </section>

          <section id="crow" className="relative scroll-mt-20 py-16">
            <ChapterHeader id="crow" title="Send a Crow" intro="Have a mission for me? Write it down and a crow will carry it to my inbox." />
            <div className="grid gap-6 md:grid-cols-[1.4fr_1fr]">
              <SendCrow />
              <div className="space-y-3">
                {[
                  { icon: Mail, label: profile.email, href: `mailto:${profile.email}` },
                  { icon: Github, label: "github.com/Zaki-goumri", href: profile.github },
                  { icon: Linkedin, label: "LinkedIn", href: profile.linkedin },
                  { icon: PenTool, label: "dev.to/zakigoumri", href: profile.devto },
                  { icon: Download, label: "Download CV", href: profile.cv },
                ].map((l) => (
                  <a
                    key={l.label}
                    href={l.href}
                    target={l.href.startsWith("http") ? "_blank" : undefined}
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 rounded-lg border border-ink-700 bg-black/40 px-4 py-3 text-sm text-paper-300 hover:border-crimson-400 hover:text-crimson-400 transition-colors"
                  >
                    <l.icon className="w-4 h-4 text-crimson-400" />
                    {l.label}
                  </a>
                ))}
              </div>
            </div>
          </section>
        </main>

        <footer className="mt-10 border-t border-crimson-500/20 py-10">
          <div className="max-w-6xl mx-auto px-4 flex flex-col items-center gap-3 text-center text-sm text-ink-300">
            <div className="flex items-center gap-2">
              <AkatsukiCloud className="w-12" />
              <Crow className="w-6 h-3 text-ink-500" />
            </div>
            <p>
              Built by <span className="text-crimson-400">Zakaria Goumri</span> · powered by tea and late-night deploys.
            </p>
            <p className="text-xs text-ink-500">Psst. Three crows hide on this page. And try typing his name.</p>
          </div>
        </footer>
      </div>
    </CrowHuntProvider>
  )
}
