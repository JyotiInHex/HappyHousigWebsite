import { useEffect, useRef, useState } from "react"

const chapters = [
  { id: "villa", img: "/img/villa.png", no: "I", place: "Alentejo, Portugal", name: "Casa Luz", line: "A house built to hold the last hour of the day.", body: "Limestone warms through the afternoon and releases it slowly after dark. The pool does not so much sit in the landscape as quietly borrow the sky.", note: "4 rooms · 3 hectares of olive grove" },
  { id: "cliff", img: "/img/cliff.png", no: "II", place: "Big Sur, California", name: "The Fog House", line: "Wake above the clouds, and let the sea decide the morning.", body: "Timber and concrete cantilever into the mist. Every room is a pause between the weather and you.", note: "3 rooms · Cliffside, 2 acres" },
  { id: "court", img: "/img/court.png", no: "III", place: "Bath, England", name: "Lemon Court", line: "A walled garden, a lit window, someone is home.", body: "Ivy-softened stone encloses a courtyard that belongs entirely to its residents, and to the lemon tree.", note: "5 rooms · Grade II listed" },
]

const styles = [
  { k: "Quiet Linen", f: "none", tint: "rgba(244,239,231,0)", cap: "Bleached oak, raw linen, a single ceramic. Mornings that move slowly." },
  { k: "Dusk Salon", f: "saturate(.8) brightness(.62) sepia(.5) hue-rotate(-12deg)", tint: "rgba(70,34,20,.35)", cap: "Walnut, lamplight and velvet. A room made for long dinners and low music." },
  { k: "Sage & Stone", f: "hue-rotate(40deg) saturate(.75) brightness(.95)", tint: "rgba(90,110,80,.22)", cap: "Plants at every sill, honed stone, air you can almost taste." },
  { k: "Gallery White", f: "grayscale(.9) brightness(1.12) contrast(.9)", tint: "rgba(255,255,255,.2)", cap: "Pale walls, sculptural forms, and nothing that asks for your attention." },
]

function useScrollFx() {
  useEffect(() => {
    const els = () => Array.from(document.querySelectorAll<HTMLElement>("[data-speed]"))
    let raf = 0
    const tick = () => {
      const vh = window.innerHeight
      els().forEach((el) => {
        const p = el.parentElement!.getBoundingClientRect()
        const c = p.top + p.height / 2 - vh / 2
        el.style.transform = `translate3d(0, ${c * -parseFloat(el.dataset.speed!)}px, 0)`
      })
      const h = document.documentElement
      const bar = document.getElementById("bar")
      if (bar) bar.style.transform = `scaleX(${h.scrollTop / (h.scrollHeight - vh)})`
      raf = 0
    }
    const on = () => { if (!raf) raf = requestAnimationFrame(tick) }
    tick()
    window.addEventListener("scroll", on, { passive: true })
    window.addEventListener("resize", on)
    const io = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && e.target.classList.add("in")), { threshold: 0.15 })
    document.querySelectorAll(".reveal").forEach((n) => io.observe(n))
    return () => { window.removeEventListener("scroll", on); window.removeEventListener("resize", on); io.disconnect() }
  }, [])
}

function Reveal({ children, className = "", delay = 0 }: { children: React.ReactNode; className?: string; delay?: number }) {
  return <div className={`reveal ${className}`} style={{ transitionDelay: `${delay}ms` }}>{children}</div>
}

function Imagine() {
  const [i, setI] = useState(0)
  const [busy, setBusy] = useState(false)
  const [prompt, setPrompt] = useState("")
  const t = useRef<number>(0)
  const gen = (n: number) => {
    if (busy) return
    setBusy(true)
    clearTimeout(t.current)
    t.current = window.setTimeout(() => { setI(n); setBusy(false) }, 1800)
  }
  const s = styles[i]
  return (
    <section id="imagine" className="bg-ink text-bone py-32 md:py-48 px-6 md:px-16">
      <div className="max-w-7xl mx-auto grid md:grid-cols-12 gap-12">
        <div className="md:col-span-4 md:pt-10">
          <Reveal>
            <p className="text-[11px] tracking-[.35em] uppercase text-clay mb-8">Chapter IV · Imagine</p>
            <h2 className="font-serif font-light text-5xl md:text-6xl leading-[1.05]">Furnish it with <em>a feeling.</em></h2>
            <p className="mt-8 text-bone/60 font-light leading-relaxed">Empty rooms are hard to love. Describe a life, and our studio's AI will dream the room around it. These are not promises of furniture, only of possibility.</p>
          </Reveal>
          <Reveal delay={150} className="mt-12 space-y-1">
            {styles.map((x, n) => (
              <button key={x.k} onClick={() => gen(n)} className={`group w-full flex items-baseline justify-between border-t border-bone/15 py-4 text-left transition-colors ${n === i && !busy ? "text-bone" : "text-bone/45 hover:text-bone"}`}>
                <span className="font-serif text-2xl italic">{x.k}</span>
                <span className="text-[10px] tracking-[.3em] uppercase">{n === i && !busy ? "Now showing" : "Envision"}</span>
              </button>
            ))}
            <div className="border-t border-bone/15" />
          </Reveal>
          <Reveal delay={250} className="mt-10">
            <form onSubmit={(e) => { e.preventDefault(); gen((i + 1 + Math.floor(Math.random() * 3)) % styles.length) }} className="flex items-end gap-4 border-b border-bone/30 pb-3 focus-within:border-bone transition-colors">
              <input value={prompt} onChange={(e) => setPrompt(e.target.value)} placeholder="Sunday mornings, a piano, friends staying late…" className="flex-1 bg-transparent outline-none placeholder:text-bone/30 font-serif italic text-xl" />
              <button className="text-[10px] tracking-[.3em] uppercase text-clay hover:text-bone transition-colors">Dream</button>
            </form>
          </Reveal>
        </div>
        <Reveal className="md:col-span-8">
          <div className="relative aspect-[4/3] md:aspect-[16/11] overflow-hidden">
            <img src="/img/living.png" alt="Living room reimagined" className="absolute inset-0 size-full object-cover transition-all duration-[1800ms] ease-out" style={{ filter: busy ? "blur(18px) brightness(.5)" : s.f, transform: busy ? "scale(1.08)" : "scale(1)" }} />
            <div className="absolute inset-0 transition-colors duration-[1800ms]" style={{ background: s.tint }} />
            {busy && <div className="absolute inset-0 shimmer" />}
            <div className="absolute left-6 top-6 text-[10px] tracking-[.3em] uppercase bg-ink/50 backdrop-blur px-3 py-2 flex items-center gap-3">
              <span className={`size-1.5 rounded-full bg-clay ${busy ? "animate-pulse" : ""}`} />
              {busy ? "Composing interior…" : "AI concept · " + s.k}
            </div>
            <div className="absolute inset-x-0 bottom-0 p-6 md:p-10 bg-gradient-to-t from-ink/80 to-transparent">
              <p className="font-serif italic text-2xl md:text-3xl max-w-xl font-light transition-opacity duration-700" style={{ opacity: busy ? 0 : 1 }}>{s.cap}</p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

export default function App() {
  useScrollFx()
  const nav = [["Arrive", "#arrive"], ["Wander", "#villa"], ["Imagine", "#imagine"], ["Meet us", "#curator"], ["Begin", "#begin"]]
  return (
    <div className="font-sans">
      <div id="bar" className="fixed top-0 left-0 right-0 h-px bg-clay origin-left z-50" style={{ transform: "scaleX(0)" }} />
      <header className="fixed top-0 inset-x-0 z-40 flex items-center justify-between px-6 md:px-14 py-6 text-bone mix-blend-difference">
        <a href="#arrive" className="font-serif text-2xl tracking-wide">HappyHousing</a>
        <nav className="hidden md:flex gap-10 text-[11px] tracking-[.3em] uppercase">
          {nav.map(([l, h], n) => (
            <a key={l} href={h} className="opacity-70 hover:opacity-100 transition-opacity"><span className="font-serif italic normal-case tracking-normal mr-2 opacity-60">{n + 1}.</span>{l}</a>
          ))}
        </nav>
      </header>

      <section id="arrive" className="relative h-screen overflow-hidden text-bone">
        <img src="/img/villa.png" alt="" data-speed="-0.25" className="absolute inset-0 size-full object-cover drift" />
        <div className="absolute inset-0 bg-gradient-to-b from-ink/40 via-ink/10 to-ink/70" />
        <div className="relative h-full flex flex-col justify-end px-6 md:px-14 pb-24 fadeup">
          <p className="text-[11px] tracking-[.4em] uppercase mb-6 opacity-80">A private collection of homes</p>
          <h1 className="font-serif font-light text-6xl md:text-[9rem] leading-[.95] max-w-5xl">Find the place <em className="text-bone/80">that finds you.</em></h1>
          <div className="mt-14 flex items-center gap-4 text-[10px] tracking-[.35em] uppercase">
            <span className="block w-px h-14 bg-bone/70 scrollline" /> Step inside
          </div>
        </div>
      </section>

      <section className="py-40 md:py-64 px-6 text-center">
        <Reveal>
          <p className="font-serif font-light text-3xl md:text-6xl leading-[1.2] max-w-4xl mx-auto">We do not list properties. We <em className="text-clay">introduce</em> you to houses, one at a time, the way you'd introduce a friend.</p>
        </Reveal>
      </section>

      {chapters.map((c, n) => (
        <section key={c.id} id={c.id} className="relative">
          <div className="relative h-[110vh] overflow-hidden">
            <img src={c.img} alt={c.name} data-speed="0.18" className="absolute -top-[15%] w-full h-[130%] object-cover" />
            <div className="absolute inset-0 bg-ink/25" />
            <div className={`absolute inset-0 flex flex-col justify-center px-6 md:px-20 text-bone ${n % 2 ? "items-end text-right" : ""}`}>
              <Reveal>
                <p className="text-[11px] tracking-[.4em] uppercase mb-6">Chapter {c.no} · {c.place}</p>
                <h2 className="font-serif font-light text-6xl md:text-9xl">{c.name}</h2>
              </Reveal>
            </div>
          </div>
          <div className="px-6 md:px-20 py-32 md:py-44 grid md:grid-cols-12 gap-10 max-w-7xl mx-auto">
            <Reveal className={`md:col-span-6 ${n % 2 ? "md:col-start-7" : "md:col-start-2"}`}>
              <p className="font-serif italic text-4xl md:text-5xl font-light leading-tight">{c.line}</p>
            </Reveal>
            <Reveal delay={200} className={`md:col-span-4 ${n % 2 ? "md:col-start-2 md:row-start-1" : "md:col-start-8"} md:pt-4`}>
              <p className="text-ink/65 font-light leading-loose">{c.body}</p>
              <p className="mt-8 text-[11px] tracking-[.3em] uppercase text-clay">{c.note}</p>
              <a href="#begin" className="group inline-flex items-center gap-4 mt-8 text-[11px] tracking-[.3em] uppercase">
                Ask to visit <span className="block h-px w-10 bg-ink transition-all duration-500 group-hover:w-20" />
              </a>
            </Reveal>
          </div>
        </section>
      ))}

      <Imagine />

      <section id="curator" className="py-32 md:py-52 px-6 md:px-20 max-w-6xl mx-auto grid md:grid-cols-12 gap-12 items-center">
        <Reveal className="md:col-span-5">
          <div className="aspect-[3/4] overflow-hidden relative">
            <img src="/img/court.png" alt="" data-speed="0.08" className="absolute -top-[8%] h-[116%] w-auto max-w-none object-cover -left-[60%]" />
          </div>
        </Reveal>
        <Reveal delay={150} className="md:col-span-6 md:col-start-7">
          <p className="text-[11px] tracking-[.35em] uppercase text-clay mb-8">Chapter V · Your curator</p>
          <h2 className="font-serif font-light text-4xl md:text-6xl leading-tight">Every journey begins with a <em>conversation,</em> not a filter.</h2>
          <p className="mt-8 text-ink/65 font-light leading-loose">Tell us how you want to feel at home. Your curator will listen, then present no more than three houses, each with its story, its light and its neighbours.</p>
          <p className="mt-8 font-serif italic text-2xl">Elodie Marchetti, Founding Curator</p>
        </Reveal>
      </section>

      <section id="begin" className="relative bg-ink text-bone py-40 md:py-60 px-6 text-center overflow-hidden">
        <img src="/img/cliff.png" alt="" className="absolute inset-0 size-full object-cover opacity-25" />
        <Reveal className="relative">
          <p className="text-[11px] tracking-[.4em] uppercase text-clay mb-8">Begin</p>
          <h2 className="font-serif font-light text-5xl md:text-8xl max-w-4xl mx-auto leading-none">Shall we find <em>your</em> house?</h2>
          <form onSubmit={(e) => e.preventDefault()} className="mt-16 max-w-md mx-auto flex gap-4 border-b border-bone/40 pb-3 focus-within:border-bone transition-colors">
            <input type="email" placeholder="Your email" className="flex-1 bg-transparent outline-none font-serif italic text-xl placeholder:text-bone/40" />
            <button className="text-[10px] tracking-[.3em] uppercase hover:text-clay transition-colors">Introduce us</button>
          </form>
        </Reveal>
        <footer className="relative mt-40 flex flex-col md:flex-row justify-between gap-4 text-[10px] tracking-[.3em] uppercase text-bone/40 max-w-7xl mx-auto">
          <span>HappyHousing © 2025</span><span>Lisbon · Big Sur · Bath</span>
        </footer>
      </section>
    </div>
  )
}
