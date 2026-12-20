import { Link } from "react-router"
import { Eyebrow, NextStop, Reveal, Words } from "../components"

const stats = [["2011", "The year we opened on Zoo Road"], ["140+", "Homes introduced, never listed"], ["9", "Neighbourhoods we know by heart"], ["1", "Curator on every conversation"]]
const checks = [
  ["Seismic honesty", "Guwahati sits in Seismic Zone V. We read the structure before the staircase, and we say so plainly."],
  ["Monsoon behaviour", "We visit in the rain. Drainage, plinth heights and hill-slope retaining walls are checked against real downpours."],
  ["Clean title", "Patta, mutation and land records are verified through Assam's official land portals before any introduction."],
  ["Assam-type wisdom", "Timber-frame houses move with the earth. We know which restorations honour that and which quietly undo it."],
]
const people = [
  ["Elodie Barua", "Founding Curator", "Grew up in Uzan Bazaar. Believes a house should be introduced like a person."],
  ["Rahul Saikia", "Head of Residences", "Structural engineer turned storyteller. Has walked every plot in Khanapara."],
  ["Meera Choudhury", "Interiors & Imagery", "Directs the photography and the AI interior studio; trained in Santiniketan."],
  ["Dhrubajyoti Das", "Client Journeys", "Your first call and your last. Knows the best tea in every neighbourhood."],
]
const areas = ["Khanapara", "Bharalumukh", "Uzan Bazaar", "Ganeshguri", "Zoo Road", "Beltola", "Sonapur", "Nilachal", "Dispur"]

export default function Studio() {
  return (
    <div>
      <section className="relative h-screen overflow-hidden text-bone">
        <img src="/img/studio.webp" alt="" data-speed="0.2" className="absolute -top-[15%] left-0 w-full h-[130%] object-cover drift" />
        <div className="absolute inset-0 bg-gradient-to-b from-ink/40 via-ink/10 to-ink/75" />
        <div className="relative h-full flex flex-col justify-end px-6 md:px-14 pb-20 fadeup">
          <Eyebrow light>6. The Studio</Eyebrow>
          <h1 className="font-serif font-light text-6xl md:text-[9rem] leading-[.95] max-w-5xl"><Words text="Small on purpose." em="Local by birth." emClass="text-bone/80" /></h1>
        </div>
      </section>

      <section className="py-36 md:py-56 px-6 md:px-20 max-w-6xl mx-auto grid md:grid-cols-12 gap-12">
        <Reveal className="md:col-span-7"><p className="font-serif font-light text-3xl md:text-5xl leading-[1.2]">HappyHousing began at a kitchen table in Zoo Road, with one belief: a family's most important decision deserves the <em className="text-clay">attention of a friend,</em> not the pressure of a salesman.</p></Reveal>
        <Reveal delay={200} className="md:col-span-5 md:pt-6 text-ink/65 font-light leading-loose">
          <p>We represent a small number of exceptional homes across Guwahati: riverside residences, hillside retreats, restored Assam-type houses, and estates at the tea-garden edge. Every one we take on, we first live with for a week.</p>
          <p className="mt-6">The result is a business that sells slowly and recommends honestly. Sometimes the right house is not one of ours, and we tell people so.</p>
        </Reveal>
      </section>

      <section className="border-y border-ink/15">
        <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4">
          {stats.map(([n, l], i) => (
            <Reveal key={n} delay={i * 100} className="p-8 md:p-12 md:border-r last:border-0 border-ink/15">
              <p className="font-serif text-6xl md:text-8xl font-light text-clay">{n}</p>
              <p className="text-sm text-ink/55 font-light mt-3 max-w-[16ch]">{l}</p>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="bg-ink text-bone py-32 md:py-48 px-6 md:px-20">
        <div className="max-w-6xl mx-auto">
          <Reveal><Eyebrow>What we check that others don't</Eyebrow><h2 className="font-serif font-light text-4xl md:text-7xl max-w-3xl leading-tight">Expertise you will only notice when it matters.</h2></Reveal>
          <div className="mt-20 grid md:grid-cols-2 gap-x-16">
            {checks.map(([t, d], i) => (
              <Reveal key={t} delay={i * 100} className="border-t border-bone/15 py-8">
                <h3 className="font-serif italic text-3xl">{t}</h3>
                <p className="text-bone/55 font-light leading-loose mt-3">{d}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="py-32 md:py-48 px-6 md:px-20 max-w-6xl mx-auto">
        <Reveal><Eyebrow>The people</Eyebrow></Reveal>
        {people.map(([n, r, b], i) => (
          <Reveal key={n} delay={i * 60}>
            <div className="grid md:grid-cols-12 gap-4 items-baseline border-t border-ink/15 py-8 group">
              <h3 className="md:col-span-5 font-serif text-4xl md:text-5xl font-light group-hover:text-clay transition-colors">{n}</h3>
              <p className="md:col-span-3 text-[11px] tracking-[.3em] uppercase text-clay">{r}</p>
              <p className="md:col-span-4 text-ink/60 font-light leading-relaxed">{b}</p>
            </div>
          </Reveal>
        ))}
      </section>

      <section className="py-24 px-6 text-center bg-clay/10">
        <Reveal>
          <Eyebrow>Our Guwahati</Eyebrow>
          <p className="font-hand text-3xl md:text-5xl max-w-4xl mx-auto leading-snug">{areas.join("  ·  ")}</p>
          <Link to="/journal" className="group inline-flex items-center gap-4 mt-12 text-[11px] tracking-[.3em] uppercase">Tell us which one is yours <span className="block h-px w-10 bg-ink transition-all duration-500 group-hover:w-20" /></Link>
        </Reveal>
      </section>

      <NextStop to="/" eyebrow="Return" title="The Collection" img="/img/river.webp" blurb="Where the river is always waiting." />
    </div>
  )
}
