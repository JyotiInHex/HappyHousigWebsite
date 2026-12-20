import { useRef } from "react"
import { Link } from "react-router"
import { bySlug, collections } from "../data"
import { Eyebrow, NextStop, Reveal } from "../components"

function Row({ title, note, slugs, idx }: (typeof collections)[number] & { idx: number }) {
  const ref = useRef<HTMLDivElement>(null)
  const go = (d: number) => ref.current?.scrollBy({ left: d * (ref.current.clientWidth * 0.6), behavior: "smooth" })
  return (
    <section className="py-16 md:py-24">
      <div className="px-6 md:px-14 flex items-end justify-between mb-10 gap-6">
        <Reveal>
          <p className="font-hand text-clay text-lg mb-2">Collection {["I", "II", "III"][idx]}</p>
          <h2 className="font-serif font-light text-4xl md:text-7xl">{title}</h2>
          <p className="text-ink/55 font-light mt-3">{note}</p>
        </Reveal>
        <div className="hidden md:flex gap-3 text-[11px] tracking-[.3em] uppercase">
          <button onClick={() => go(-1)} aria-label="Previous" className="size-12 border border-ink/30 rounded-full hover:bg-ink hover:text-bone transition-colors">←</button>
          <button onClick={() => go(1)} aria-label="Next" className="size-12 border border-ink/30 rounded-full hover:bg-ink hover:text-bone transition-colors">→</button>
        </div>
      </div>
      <div ref={ref} className="noscroll flex gap-6 md:gap-10 overflow-x-auto snap-x snap-mandatory px-6 md:px-14 pb-4">
        {slugs.map((s) => {
          const p = bySlug(s)!
          return (
            <Link key={s} to={`/portfolio/${p.slug}`} className="group snap-start shrink-0 w-[82vw] md:w-[46vw] lg:w-[38vw]">
              <div className="relative aspect-[4/5] md:aspect-[5/4] overflow-hidden bg-ink/10">
                <img src={p.img} alt={p.name} className="absolute inset-0 size-full object-cover transition-transform duration-[2200ms] ease-out group-hover:scale-105" style={{ objectPosition: p.focal }} />
                <div className="absolute inset-0 bg-gradient-to-t from-ink/60 via-transparent to-transparent opacity-80" />
                <p className="absolute left-6 bottom-6 right-6 font-serif italic text-xl md:text-2xl text-bone font-light opacity-0 translate-y-3 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-700">{p.line}</p>
              </div>
              <div className="flex items-baseline justify-between mt-5">
                <h3 className="font-serif text-3xl md:text-4xl font-light">{p.name}</h3>
                <span className="text-[10px] tracking-[.3em] uppercase text-clay">{p.area}</span>
              </div>
              <p className="text-ink/50 text-sm font-light mt-1">{p.kind} · {p.price}</p>
            </Link>
          )
        })}
        <div className="shrink-0 w-6 md:w-14" />
      </div>
    </section>
  )
}

export default function Portfolio() {
  return (
    <div>
      <section className="pt-44 pb-16 px-6 md:px-14 max-w-5xl">
        <Reveal>
          <Eyebrow>2. The Portfolio</Eyebrow>
          <h1 className="font-serif font-light text-6xl md:text-9xl leading-[.95]">Houses, hung like <em className="text-clay">paintings.</em></h1>
          <p className="mt-10 text-ink/60 font-light leading-loose max-w-xl">Six residences across Guwahati, arranged not by price or size but by the feeling they keep. Drag, scroll or swipe sideways through each collection.</p>
        </Reveal>
      </section>
      {collections.map((c, i) => <Row key={c.title} {...c} idx={i} />)}
      <div className="py-24 px-6 text-center">
        <Reveal>
          <p className="font-serif italic text-3xl md:text-4xl max-w-2xl mx-auto font-light">Nothing here feels right? Good. Tell us what would.</p>
        </Reveal>
      </div>
      <NextStop to="/platform" title="The Platform" img="/img/loft.webp" blurb="The tools behind the introduction: PropGPT, consent-led enquiries, your Housing Locker." />
    </div>
  )
}
