import { useEffect, useState } from "react"
import { Link, Navigate, useParams } from "react-router"
import { bySlug, properties } from "../data"
import { Eyebrow, NextStop, Reveal, Words } from "../components"
import { isPropertySaved, SAVED_PROPERTIES_EVENT, toggleSavedProperty } from "../utils/savedProperties"

export default function PropertyPage() {
  const { slug } = useParams()
  const [saved, setSaved] = useState(() => isPropertySaved(slug ?? ""))

  useEffect(() => {
    setSaved(isPropertySaved(slug ?? ""))
    const syncSaved = () => setSaved(isPropertySaved(slug ?? ""))
    window.addEventListener(SAVED_PROPERTIES_EVENT, syncSaved)
    window.addEventListener("storage", syncSaved)
    return () => {
      window.removeEventListener(SAVED_PROPERTIES_EVENT, syncSaved)
      window.removeEventListener("storage", syncSaved)
    }
  }, [slug])

  const p = bySlug(slug ?? "")
  if (!p) return <Navigate to="/portfolio" replace />
  const next = properties[(properties.indexOf(p) + 1) % properties.length]
  const specs: [string, string][] = [
    ["Residence", p.kind], ["Rooms", `${p.beds} bed · ${p.baths} bath`], ["Interiors", `${p.sqft} sq ft`], ["Setting", p.plot], ["Built", p.year], ["Guide price", p.price],
  ]
  return (
    <div>
      <section className="relative h-screen overflow-hidden text-bone">
        <img src={p.img} alt={p.name} data-speed="0.2" className="absolute -top-[15%] left-0 w-full h-[130%] object-cover drift" style={{ objectPosition: p.focal }} />
        <div className="absolute inset-0 bg-gradient-to-b from-ink/40 via-transparent to-ink/70" />
        <div className="relative h-full flex flex-col justify-end px-6 md:px-14 pb-20 fadeup">
          <div className="flex flex-wrap items-center gap-6 mb-8">
            <Link to="/portfolio" className="text-[11px] tracking-[.35em] uppercase opacity-70 hover:opacity-100 w-fit">← The Portfolio</Link>
            <button type="button" onClick={() => setSaved(toggleSavedProperty(p.slug).includes(p.slug))} aria-pressed={saved} className="border border-bone/60 px-4 py-2 text-[10px] tracking-[.25em] uppercase hover:bg-bone hover:text-ink transition-colors">
              {saved ? "♥ Saved to your homes" : "♡ Save this home"}
            </button>
          </div>
          <p className="text-[11px] tracking-[.4em] uppercase mb-4">{p.area}, Guwahati</p>
          <h1 className="font-serif font-light text-6xl md:text-[9rem] leading-[.95]"><Words text={p.name} /></h1>
        </div>
      </section>

      <div className="relative">
        {/* Quick specs: quiet, sticky, never in the way of the story */}
        <aside className="hidden xl:block absolute right-10 top-0 bottom-0 w-64 z-10">
          <div className="sticky top-32 mt-32">
            <p className="text-[10px] tracking-[.35em] uppercase text-clay mb-6">Quick specs</p>
            <dl className="border-t border-ink/15">
              {specs.map(([k, v]) => (
                <div key={k} className="py-3 border-b border-ink/10">
                  <dt className="text-[10px] tracking-[.25em] uppercase text-ink/40">{k}</dt>
                  <dd className="font-serif text-xl">{v}</dd>
                </div>
              ))}
            </dl>
            <Link to={`/experience?property=${p.slug}`} className="mt-8 block text-center border border-ink py-4 text-[11px] tracking-[.3em] uppercase hover:bg-ink hover:text-bone transition-colors">Request a private visit</Link>
          </div>
        </aside>

        <section className="px-6 md:px-20 xl:pr-96 py-32 md:py-48 max-w-6xl mx-auto">
          <Reveal>
            <p className="font-serif italic text-4xl md:text-6xl font-light leading-tight">{p.line}</p>
          </Reveal>
          <Reveal delay={150} className="mt-16 md:ml-24 max-w-xl">
            <p className="text-ink/70 font-light leading-loose text-lg">{p.story}</p>
          </Reveal>
        </section>

        {/* Specs for narrower screens */}
        <section className="xl:hidden px-6 pb-24">
          <p className="text-[10px] tracking-[.35em] uppercase text-clay mb-4">Quick specs</p>
          <dl className="grid grid-cols-2 gap-x-6 border-t border-ink/15">
            {specs.map(([k, v]) => (
              <div key={k} className="py-3 border-b border-ink/10">
                <dt className="text-[10px] tracking-[.25em] uppercase text-ink/40">{k}</dt>
                <dd className="font-serif text-lg">{v}</dd>
              </div>
            ))}
          </dl>
        </section>
      </div>

      <section className="relative h-[90vh] overflow-hidden">
        <img src={p.img} alt="" data-speed="0.2" className="absolute -top-[15%] w-full h-[130%] object-cover scale-125" style={{ objectPosition: "20% 70%" }} />
        <div className="absolute inset-0 bg-ink/20" />
      </section>

      <section className="px-6 md:px-20 xl:pr-96 py-32 md:py-44 max-w-6xl mx-auto">
        <Reveal>
          <Eyebrow>What you will notice</Eyebrow>
        </Reveal>
        <ul>
          {p.features.map((f, n) => (
            <Reveal key={f} delay={n * 80}>
              <li className="flex items-baseline gap-6 border-t border-ink/15 py-6 font-serif text-2xl md:text-4xl font-light">
                <span className="text-clay italic text-xl w-8">{n + 1}</span>{f}
              </li>
            </Reveal>
          ))}
        </ul>
      </section>

      <section className="bg-ink text-bone py-32 md:py-48 px-6 md:px-20">
        <div className="max-w-6xl mx-auto grid md:grid-cols-12 gap-12">
          <Reveal className="md:col-span-7">
            <Eyebrow>The neighbourhood · {p.area}</Eyebrow>
            <h2 className="font-serif font-light text-4xl md:text-7xl leading-[1.05]">{p.neighbourhood.title}</h2>
          </Reveal>
          <Reveal delay={150} className="md:col-span-5 md:pt-24">
            <p className="text-bone/65 font-light leading-loose">{p.neighbourhood.text}</p>
            <div className="mt-10 border-t border-bone/15 pt-6">
              <p className="text-[10px] tracking-[.3em] uppercase text-clay mb-2">What you will hear</p>
              <p className="font-serif italic text-2xl">{p.neighbourhood.sounds}</p>
            </div>
            <div className="mt-6 border-t border-bone/15 pt-6">
              <p className="text-[10px] tracking-[.3em] uppercase text-clay mb-2">Within reach</p>
              <p className="font-serif italic text-2xl">{p.neighbourhood.walk}</p>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="py-32 px-6 text-center">
        <Reveal>
          <h2 className="font-serif font-light text-4xl md:text-6xl">Hear the house <em>for yourself.</em></h2>
          <Link to={`/experience?property=${p.slug}`} className="group inline-flex items-center gap-4 mt-10 text-[11px] tracking-[.3em] uppercase">
            Arrange a private viewing <span className="block h-px w-10 bg-ink transition-all duration-500 group-hover:w-20" />
          </Link>
        </Reveal>
      </section>

      <NextStop to={`/portfolio/${next.slug}`} eyebrow="Next residence" title={next.name} img={next.img} blurb={next.area + ", Guwahati"} />
    </div>
  )
}
