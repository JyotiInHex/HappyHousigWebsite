import { useState } from "react"
import { Link } from "react-router"
import { Eyebrow, NextStop, Reveal, Words } from "../components"

const problems = [
  ["Too many calls", "One enquiry can trigger repeated calls from several brokers."],
  ["Hard to find the right fit", "Listings are inconsistent and difficult to compare."],
  ["Details everywhere", "Documents and transaction details scatter across channels."],
]

const asks = [
  { q: "Where should I look for quiet mornings?", a: "Start with Nilachal and Khanapara. Both are green and hushed at dawn. Bharalumukh suits you if you'd rather wake to the river. I can line up three homes in each." },
  { q: "What should I ask before I buy?", a: "Ask about land records (patta and mutation), the structure's seismic design, and how the plot drains in heavy rain. I'll make a checklist. A curator will walk you through the rest." },
  { q: "Renting or buying?", a: "It depends on how long you plan to stay. Tell me your timeline and budget, and I'll show you both paths side by side. Your curator then helps with the final decision." },
]

const lockerTabs = {
  Rent: ["Rental agreement, 11 months", "Security deposit receipt", "Landlord ID and contact", "Monthly rent receipts"],
  Ownership: ["Sale deed", "Patta and mutation record", "Property tax receipts", "Home loan sanction letter"],
  Records: ["Electricity and water bills", "Society no-objection letter", "Warranty cards", "Renovation invoices"],
} as const

const steps = [["Start", "Tell us what you need"], ["Guide", "Get help from PropGPT"], ["Discover", "Search and transact"], ["Organise", "Save documents in Locker"]]
const phases = [
  ["Phase 1", "MVP", "Test unwanted-call control and the core user journey."],
  ["Phase 2", "Launch", "Pilot PropGPT and property discovery."],
  ["Phase 3", "Expand", "Add transaction support and the Housing Locker."],
]

function PropGPT() {
  const [i, setI] = useState(0)
  const [typing, setTyping] = useState(false)
  const ask = (n: number) => { if (n === i && !typing) return; setTyping(true); setTimeout(() => { setI(n); setTyping(false) }, 900) }
  return (
    <div className="border border-bone/15 p-6 md:p-10 bg-bone/[.03]">
      <div className="flex flex-wrap gap-2 mb-8">
        {asks.map((x, n) => <button key={x.q} onClick={() => ask(n)} className={`text-sm px-4 py-2 border transition-colors ${n === i ? "border-mint text-mint" : "border-bone/20 text-bone/60 hover:border-bone"}`}>{x.q}</button>)}
      </div>
      <p className="font-hand text-bone/50 text-sm mb-3">You asked</p>
      <p className="font-serif text-2xl md:text-3xl mb-8">{asks[i].q}</p>
      <p className="text-[10px] tracking-[.3em] uppercase text-mint mb-3">PropGPT</p>
      {typing ? <p className="flex gap-1.5 h-20 items-center">{[0, 1, 2].map((d) => <span key={d} className="size-1.5 rounded-full bg-mint animate-pulse" style={{ animationDelay: `${d * 200}ms` }} />)}</p>
        : <p key={i} className="text-bone/80 leading-loose fadeup min-h-20">{asks[i].a}</p>}
      <p className="text-xs text-bone/35 mt-6">Illustrative responses. PropGPT supports, and never replaces, expert advice.</p>
    </div>
  )
}

function Enquiry() {
  const [on, setOn] = useState(false)
  return (
    <div className="border border-ink/15 p-6 md:p-10 bg-white/40">
      <div className="grid sm:grid-cols-3 gap-6 text-center">
        {[["Relevant listings", "Search by location and needs"], ["Controlled enquiry", "Contact with your permission"], ["Transaction support", "Visits and next steps"]].map(([t, d], n) => (
          <div key={t} className={`transition-opacity duration-700 ${n > 0 && !on ? "opacity-30" : "opacity-100"}`}>
            <p className="font-serif text-4xl text-coral">{n + 1}</p>
            <p className="font-serif text-xl mt-2">{t}</p>
            <p className="text-sm text-ink/50 mt-1">{d}</p>
          </div>
        ))}
      </div>
      <button onClick={() => setOn(!on)} aria-pressed={on} className="mt-10 w-full flex items-center justify-between gap-6 border border-ink/20 px-6 py-5 text-left hover:border-ink transition-colors">
        <span><span className="block font-serif text-xl">Allow Luit Terrace's curator to call me</span><span className="block text-sm text-ink/50">{on ? "Permission granted for this house only. Withdraw any time." : "Off. No one will contact you."}</span></span>
        <span className={`shrink-0 w-14 h-8 rounded-full p-1 transition-colors duration-500 ${on ? "bg-deep" : "bg-ink/15"}`}><span className={`block size-6 rounded-full bg-bone transition-transform duration-500 ${on ? "translate-x-6" : ""}`} /></span>
      </button>
    </div>
  )
}

function Locker() {
  const [tab, setTab] = useState<keyof typeof lockerTabs>("Rent")
  return (
    <div className="border border-bone/15 p-6 md:p-10 bg-bone/[.03]">
      <div className="flex gap-8 border-b border-bone/15 mb-4">
        {(Object.keys(lockerTabs) as (keyof typeof lockerTabs)[]).map((k) => (
          <button key={k} onClick={() => setTab(k)} className={`pb-4 -mb-px border-b transition-colors font-serif text-2xl ${k === tab ? "border-mint text-bone" : "border-transparent text-bone/40 hover:text-bone"}`}>{k}</button>
        ))}
      </div>
      <ul key={tab}>
        {lockerTabs[tab].map((d, n) => (
          <li key={d} className="flex items-center justify-between py-4 border-b border-bone/10 fadeup" style={{ animationDelay: `${n * 90}ms` }}>
            <span className="font-light">{d}</span><span className="text-[10px] tracking-[.3em] uppercase text-mint">Stored</span>
          </li>
        ))}
      </ul>
      <p className="text-xs text-bone/35 mt-6">Privacy and security are designed in from day one.</p>
    </div>
  )
}

export default function Platform() {
  return (
    <div>
      <section className="relative h-screen overflow-hidden text-bone">
        <img src="/img/loft.webp" alt="" data-speed="0.2" className="absolute -top-[15%] left-0 w-full h-[130%] object-cover drift" />
        <div className="absolute inset-0 bg-gradient-to-b from-deep/70 via-deep/30 to-deep/85" />
        <div className="relative h-full flex flex-col justify-end px-6 md:px-14 pb-20 fadeup">
          <Eyebrow light>The Platform</Eyebrow>
          <h1 className="font-serif text-6xl md:text-[9rem] leading-[.95] max-w-5xl"><Words text="A calmer way" em="to find a home." emClass="text-mint" /></h1>
          <p className="mt-8 font-hand text-xl md:text-2xl text-bone/85 max-w-xl">A smarter housing discovery and transaction platform, built around you.</p>
        </div>
      </section>

      <section className="py-32 md:py-48 px-6 md:px-20 max-w-6xl mx-auto">
        <Reveal><Eyebrow>The problem</Eyebrow><h2 className="font-serif text-4xl md:text-7xl max-w-3xl leading-[1.05]">Finding a home can feel like a <em className="text-clay">full-time job.</em></h2></Reveal>
        <div className="mt-20 grid md:grid-cols-3 gap-10">
          {problems.map(([t, d], n) => (
            <Reveal key={t} delay={n * 120} className="border-t border-ink/20 pt-6">
              <p className="font-serif text-5xl text-coral">{`0${n + 1}`}</p>
              <h3 className="font-serif text-3xl mt-3">{t}</h3>
              <p className="text-ink/60 mt-3 leading-relaxed">{d}</p>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="bg-deep text-bone py-32 md:py-44 px-6 md:px-20">
        <div className="max-w-6xl mx-auto">
          <Reveal><Eyebrow light>Our solution</Eyebrow><h2 className="font-serif text-5xl md:text-8xl leading-[1.02] max-w-4xl">One connected journey <em className="text-mint">for housing.</em></h2></Reveal>
          <div className="mt-20 grid md:grid-cols-3 gap-px bg-bone/15">
            {[["PropGPT", "Ask · Understand · Decide"], ["Search & Transaction", "Discover · Enquire · Move forward"], ["Housing Locker", "Store · Organise · Access"]].map(([t, d], n) => (
              <Reveal key={t} delay={n * 120} className="bg-deep p-8 md:p-10">
                <p className="font-hand text-mint">Model {n + 1}</p>
                <h3 className="font-serif text-4xl mt-2">{t}</h3>
                <p className="text-[11px] tracking-[.3em] uppercase text-bone/50 mt-4">{d}</p>
              </Reveal>
            ))}
          </div>
          <Reveal><p className="font-serif text-2xl md:text-3xl mt-16 max-w-2xl text-bone/80">We begin by reducing unwanted contact, and putting the home seeker in control.</p></Reveal>
        </div>
      </section>

      <section className="bg-deep text-bone pb-32 md:pb-44 px-6 md:px-20 border-t border-bone/10">
        <div className="max-w-6xl mx-auto grid md:grid-cols-12 gap-12 pt-32">
          <Reveal className="md:col-span-5"><Eyebrow light>Model 1</Eyebrow><h2 className="font-serif text-5xl md:text-6xl leading-tight">PropGPT, a housing <em className="text-mint">assistant.</em></h2>
            <ul className="mt-10 space-y-3 text-bone/65">{["Understands your housing needs", "Answers common housing questions", "Guides you towards relevant listings", "Supports, never replaces, expert advice"].map((x) => <li key={x} className="border-t border-bone/10 pt-3">{x}</li>)}</ul></Reveal>
          <Reveal delay={150} className="md:col-span-7"><PropGPT /></Reveal>
        </div>
      </section>

      <section className="py-32 md:py-44 px-6 md:px-20">
        <div className="max-w-6xl mx-auto grid md:grid-cols-12 gap-12">
          <Reveal className="md:col-span-7 md:order-2"><Eyebrow>Model 2</Eyebrow><h2 className="font-serif text-5xl md:text-6xl leading-tight">Search &amp; <em className="text-clay">Transaction.</em></h2>
            <p className="mt-8 text-ink/65 leading-loose max-w-md">Move from browsing to taking the next step. Discovery should be relevant, transparent and led by you. This is why every enquiry begins with a switch that only you can turn on.</p></Reveal>
          <Reveal delay={150} className="md:col-span-12 md:order-3"><Enquiry /></Reveal>
        </div>
      </section>

      <section className="bg-deep text-bone py-32 md:py-44 px-6 md:px-20">
        <div className="max-w-6xl mx-auto grid md:grid-cols-12 gap-12">
          <Reveal className="md:col-span-5"><Eyebrow light>Model 3</Eyebrow><h2 className="font-serif text-5xl md:text-6xl leading-tight">The Housing Locker, <em className="text-mint">organised.</em></h2>
            <p className="mt-8 text-bone/65 leading-loose">A digital place for your rent, ownership and property records. Everything is easy to find and ready when you need it.</p></Reveal>
          <Reveal delay={150} className="md:col-span-7"><Locker /></Reveal>
        </div>
      </section>

      <section className="py-32 md:py-48 px-6 md:px-20 max-w-6xl mx-auto">
        <Reveal><Eyebrow>How it works</Eyebrow><h2 className="font-serif text-4xl md:text-7xl max-w-3xl leading-[1.05]">A simple journey. <em className="text-clay">Three connected services.</em></h2></Reveal>
        <ol className="mt-20 grid md:grid-cols-4 gap-8">
          {steps.map(([k, v], n) => (
            <Reveal key={k} delay={n * 120}>
              <li className="relative pt-8 border-t border-ink/20 list-none">
                <span className="absolute -top-px left-0 h-px bg-coral w-12" />
                <p className="font-hand text-clay">{n + 1}. {k}</p>
                <p className="font-serif text-3xl mt-2">{v}</p>
              </li>
            </Reveal>
          ))}
        </ol>
        <Reveal><p className="font-hand text-xl mt-16 text-ink/60">Consent and control at every step.</p></Reveal>
      </section>

      <section className="bg-clay/10 py-32 md:py-44 px-6 md:px-20">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-16">
          <Reveal><Eyebrow>Who we serve</Eyebrow>
            {["Renters & home buyers", "Owners & landlords", "Agents & developers"].map((x) => <p key={x} className="font-serif text-3xl md:text-4xl border-t border-ink/15 py-5">{x}</p>)}</Reveal>
          <Reveal delay={150}><Eyebrow>How we are sustained</Eyebrow>
            {["Listing and subscription fees", "Premium PropGPT features", "Transaction-related service fees", "Premium Locker services"].map((x) => <p key={x} className="font-serif text-3xl md:text-4xl border-t border-ink/15 py-5">{x}</p>)}
            <p className="text-xs text-ink/45 mt-4">Planned possibilities, to be validated with early users.</p></Reveal>
        </div>
      </section>

      <section className="py-32 md:py-48 px-6 md:px-20 max-w-6xl mx-auto">
        <Reveal><Eyebrow>The plan</Eyebrow><h2 className="font-serif text-4xl md:text-7xl leading-[1.05]">Build, test, learn, <em className="text-clay">then scale.</em></h2></Reveal>
        <div className="mt-20 relative grid md:grid-cols-3 gap-10">
          <span className="hidden md:block absolute top-[7px] left-0 right-0 h-px bg-ink/20" />
          {phases.map(([p, t, d], n) => (
            <Reveal key={t} delay={n * 150} className="relative pt-12">
              <span className={`absolute top-0 left-0 size-3.5 rounded-full ${n === 0 ? "bg-mint ring-4 ring-mint/25" : "bg-ink/25"}`} />
              <p className="font-hand text-clay">{p}</p>
              <h3 className="font-serif text-5xl">{t}</h3>
              <p className="text-ink/60 mt-3 max-w-xs leading-relaxed">{d}</p>
            </Reveal>
          ))}
        </div>
        <Reveal><p className="mt-16 text-ink/60 max-w-xl">Partners, pilots and early users are welcome. <Link to="/studio" className="underline underline-offset-4 hover:text-clay">Meet the studio</Link> to start a conversation.</p></Reveal>
      </section>

      <NextStop to="/journal" title="The Curator's Journal" img="/img/hill.webp" blurb="Try it: describe your ideal Guwahati in your own words." />
    </div>
  )
}
