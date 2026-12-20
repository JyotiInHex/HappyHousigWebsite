import { useEffect, useRef, useState } from "react"
import { Link, useSearchParams } from "react-router"
import { properties, type Property } from "../data"
import { Eyebrow, NextStop, Reveal } from "../components"

const prompts = [
  "Quiet mornings near the Brahmaputra",
  "A contemporary space on G.S. Road, close to good cafes",
  "Somewhere green for the children, with rain on the roof",
  "An old Assamese house with a verandah and soul",
  "A hilltop retreat above the mist",
]
const steps = ["Reading your words…", "Walking the lanes of Guwahati…", "Listening for the right light…", "Choosing three houses…"]

type Match = { p: Property; hits: string[]; score: number }

function curate(text: string): Match[] {
  const t = text.toLowerCase()
  const m = properties.map((p) => {
    const hits = p.keywords.filter((k) => t.includes(k))
    const areaHit = t.includes(p.area.toLowerCase()) ? 3 : 0
    return { p, hits: hits.slice(0, 4), score: hits.length + areaHit }
  })
  return m.sort((a, b) => b.score - a.score).slice(0, 3)
}

const letter = (text: string, m: Match[]) => {
  const words = Array.from(new Set(m.flatMap((x) => x.hits))).slice(0, 3)
  const feel = words.length ? `I kept coming back to ${words.map((w) => `"${w}"`).join(", ")}.` : "You left me room to imagine, so I chose houses with the widest range of feeling."
  return `Dear friend, thank you for telling me how you want to live. ${feel} Guwahati has many faces, and these three each keep a different one. Begin with the first; it came to mind before I'd finished reading.`
}

export default function Journal() {
  const [params] = useSearchParams()
  const [text, setText] = useState(params.get("q") ?? "")
  const [phase, setPhase] = useState<"idle" | "thinking" | "done">("idle")
  const [step, setStep] = useState(0)
  const [res, setRes] = useState<Match[]>([])
  const [said, setSaid] = useState("")
  const timer = useRef(0)
  const out = useRef<HTMLDivElement>(null)

  const run = (q = text) => {
    if (!q.trim() || phase === "thinking") return
    setPhase("thinking"); setStep(0)
    let n = 0
    clearInterval(timer.current)
    timer.current = window.setInterval(() => {
      n++
      if (n >= steps.length) {
        clearInterval(timer.current)
        setRes(curate(q)); setSaid(q); setPhase("done")
        setTimeout(() => out.current?.scrollIntoView({ behavior: "smooth", block: "start" }), 100)
      } else setStep(n)
    }, 900)
  }
  useEffect(() => () => clearInterval(timer.current), [])

  return (
    <div>
      <section className="min-h-screen relative flex flex-col justify-center px-6 md:px-14 pt-36 pb-20 text-bone overflow-hidden">
        <img src="/img/hill.webp" alt="" data-speed="0.2" className="absolute -top-[15%] left-0 w-full h-[130%] object-cover" />
        <div className="absolute inset-0 bg-ink/65" />
        <div className="relative max-w-5xl">
          <Eyebrow>4. The Curator's Journal · powered by PropGPT</Eyebrow>
          <h1 className="font-serif font-light text-5xl md:text-8xl leading-[.98] fadeup">Tell us how you wish to <em className="text-clay">live.</em></h1>
          <form onSubmit={(e) => { e.preventDefault(); run() }} className="mt-14">
            <label htmlFor="q" className="sr-only">Describe your ideal Guwahati</label>
            <textarea id="q" rows={3} value={text} onChange={(e) => setText(e.target.value)} onKeyDown={(e) => { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); run() } }}
              placeholder="Quiet mornings near the Brahmaputra, a verandah for tea, a short walk to the ghat…"
              className="w-full bg-transparent border-b border-bone/40 focus:border-bone outline-none resize-none font-serif italic text-3xl md:text-5xl font-light placeholder:text-bone/30 pb-4 transition-colors" />
            <div className="flex flex-wrap items-center justify-between gap-6 mt-6">
              <div className="flex flex-wrap gap-2">
                {prompts.map((p) => (
                  <button type="button" key={p} onClick={() => { setText(p); run(p) }} className="text-[11px] border border-bone/30 hover:border-bone hover:bg-bone/10 px-4 py-2 transition-colors font-light">{p}</button>
                ))}
              </div>
              <button disabled={!text.trim() || phase === "thinking"} className="text-[11px] tracking-[.3em] uppercase bg-bone text-ink px-8 py-4 hover:bg-clay hover:text-bone transition-colors disabled:opacity-30">
                {phase === "thinking" ? "Curating…" : "Ask the curator"}
              </button>
            </div>
          </form>
          {phase === "thinking" && (
            <p key={step} className="mt-10 font-serif italic text-2xl text-clay fadeup flex items-center gap-4"><span className="size-1.5 rounded-full bg-clay animate-pulse" />{steps[step]}</p>
          )}
        </div>
      </section>

      <div ref={out} className="scroll-mt-4">
        {phase === "done" && (
          <section className="py-32 md:py-44 px-6 md:px-14 max-w-7xl mx-auto">
            <Reveal className="max-w-3xl">
              <Eyebrow>A note from your curator</Eyebrow>
              <p className="font-hand text-2xl md:text-3xl leading-relaxed">“{letter(said, res)}”</p>
              <p className="mt-6 text-ink/40 text-sm font-light">You wrote: {said}</p>
            </Reveal>
            <div className="mt-24 space-y-28">
              {res.map((m, n) => (
                <Reveal key={m.p.slug}>
                  <Link to={`/portfolio/${m.p.slug}`} className="group grid md:grid-cols-12 gap-8 items-center">
                    <div className={`md:col-span-8 relative aspect-[16/10] overflow-hidden ${n % 2 ? "md:order-2" : ""}`}>
                      <img src={m.p.img} alt={m.p.name} className="absolute inset-0 size-full object-cover transition-transform duration-[2200ms] group-hover:scale-105" style={{ objectPosition: m.p.focal }} />
                    </div>
                    <div className="md:col-span-4">
                      <p className="font-hand text-clay text-lg">{["First", "Second", "Third"][n]} thought</p>
                      <h3 className="font-serif font-light text-4xl md:text-5xl mt-2">{m.p.name}</h3>
                      <p className="text-[10px] tracking-[.3em] uppercase text-ink/50 mt-2">{m.p.area} · {m.p.price}</p>
                      <p className="mt-6 text-ink/65 font-light leading-loose">{m.p.line}</p>
                      <p className="mt-6 text-sm text-ink/55 font-light">
                        {m.hits.length ? <>Because you spoke of {m.hits.map((h) => <em key={h} className="font-serif text-base text-ink mr-2">{h}</em>)}</> : "A house to widen the conversation."}
                      </p>
                      <span className="mt-8 inline-flex items-center gap-4 text-[11px] tracking-[.3em] uppercase">Enter <span className="block h-px w-10 bg-ink transition-all duration-500 group-hover:w-20" /></span>
                    </div>
                  </Link>
                </Reveal>
              ))}
            </div>
          </section>
        )}
      </div>

      {phase === "idle" && (
        <section className="py-32 px-6 text-center">
          <Reveal><p className="font-serif italic text-3xl md:text-4xl font-light max-w-2xl mx-auto">There are no filters here, no sliders, no checkboxes. Only your words.</p></Reveal>
        </section>
      )}
      <NextStop to="/experience" title="The Experience" img="/img/heritage.webp" blurb="Choose a day. We will open the door." />
    </div>
  )
}
