import { useMemo, useState } from "react"
import { Link, useSearchParams } from "react-router"
import { bySlug, properties } from "../data"
import { downloadCalendarEvent } from "../utils/calendar"
import { Eyebrow, NextStop, Reveal } from "../components"
import { readContactPreferences, saveContactPreferences } from "../utils/contactPreferences"

const slots = [
  { t: "09:00", n: "First light", note: "Mist, birdsong, empty rooms" },
  { t: "11:30", n: "Late morning", note: "Tea on the verandah" },
  { t: "16:00", n: "Golden hour", note: "The house at its warmest" },
  { t: "17:45", n: "Dusk", note: "Lamps, river or hills at blue hour" },
]
const mons = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"]
const key = (d: Date) => `${d.getFullYear()}-${d.getMonth()}-${d.getDate()}`
const same = (a: Date, b: Date) => key(a) === key(b)

export default function Experience() {
  const [params] = useSearchParams()
  const today = useMemo(() => { const d = new Date(); d.setHours(0, 0, 0, 0); return d }, [])
  const [month, setMonth] = useState(new Date(today.getFullYear(), today.getMonth(), 1))
  const [date, setDate] = useState<Date | null>(null)
  const [slot, setSlot] = useState<number | null>(null)
  const [slug, setSlug] = useState(bySlug(params.get("property") ?? "")?.slug ?? properties[0].slug)
  const [name, setName] = useState("")
  const [phone, setPhone] = useState("")
  const [guests, setGuests] = useState(2)
  const [extras, setExtras] = useState<string[]>(["Assam tea on arrival"])
  const [done, setDone] = useState(false)
  const [callConsent, setCallConsent] = useState(false)
  const [whatsAppConsent, setWhatsAppConsent] = useState(false)
  const [updatesConsent, setUpdatesConsent] = useState(false)

  const p = bySlug(slug)!
  const first = new Date(month.getFullYear(), month.getMonth(), 1)
  const days = new Date(month.getFullYear(), month.getMonth() + 1, 0).getDate()
  const cells = [...Array(first.getDay()).fill(null), ...Array.from({ length: days }, (_, i) => new Date(month.getFullYear(), month.getMonth(), i + 1))]
  // Concept: Sundays are private for the team; a few days are deterministically "taken".
  const closed = (d: Date) => d < today || d.getDay() === 0 || (d.getDate() * 7 + d.getMonth()) % 11 === 0
  const canPrev = month > new Date(today.getFullYear(), today.getMonth(), 1)
  const needsPhone = callConsent || whatsAppConsent || updatesConsent
  const ready = Boolean(date && slot !== null && name.trim() && (!needsPhone || phone.trim().length >= 8))

  const submitViewingRequest = () => {
    if (!ready || !date || slot === null) return;
    const current = readContactPreferences();
    saveContactPreferences({
      viewingCall: callConsent,
      viewingWhatsApp: whatsAppConsent,
      propertyUpdates: updatesConsent || current.propertyUpdates,
    });
    setDone(true);
  };

  const ics = () => {
    if (!date || slot === null) return

    downloadCalendarEvent({
      title: `Private viewing: ${p.name}`,
      location: p.place,
      date,
      startTime: slots[slot].t,
      filename: `${p.slug}-viewing.ics`,
    })
  }

  if (done && date && slot !== null)
    return (
      <div>
        <section className="relative min-h-screen flex items-center justify-center text-center px-6 text-bone overflow-hidden">
          <img src={p.img} alt="" className="absolute inset-0 size-full object-cover drift" style={{ objectPosition: p.focal }} />
          <div className="absolute inset-0 bg-ink/60" />
          <div className="relative max-w-2xl fadeup">
            <Eyebrow light>Your choices are noted</Eyebrow>
            <h1 className="font-serif font-light text-5xl md:text-8xl">Until then, {name.split(" ")[0]}.</h1>
            <p className="font-serif italic text-2xl md:text-3xl mt-8 text-bone/85 leading-snug">{p.name}, {date.toLocaleDateString("en-IN", { weekday: "long", day: "numeric", month: "long" })} at {slots[slot].t}, {slots[slot].n.toLowerCase()}. Your contact choices: {callConsent ? "phone call" : "no phone calls"}{whatsAppConsent ? ", WhatsApp for this viewing" : ""}{updatesConsent ? ", occasional property updates" : ""}. This prototype keeps your request in this browser only; it has not been sent to the Happy Housing team.</p>
            <div className="mt-12 flex flex-wrap gap-4 justify-center text-[11px] tracking-[.3em] uppercase">
              <button onClick={ics} className="bg-bone text-ink px-8 py-4 hover:bg-clay hover:text-bone transition-colors">Add to calendar</button>
              <Link to="/portfolio" className="border border-bone/60 px-8 py-4 hover:bg-bone/10 transition-colors">Keep wandering</Link>
            </div>
          </div>
        </section>
      </div>
    )

  return (
    <div>
      <section className="pt-44 pb-12 px-6 md:px-14 max-w-5xl">
        <Reveal>
          <Eyebrow>4. The Experience</Eyebrow>
          <h1 className="font-serif font-light text-6xl md:text-9xl leading-[.95]">Choose a day. <em className="text-clay">We'll open the door.</em></h1>
          <p className="mt-10 text-ink/60 font-light leading-loose max-w-xl">Private viewings last ninety minutes and are always one household at a time. No crowds, no brochures. Just you, your curator and the house.</p>
        </Reveal>
      </section>

      <section className="px-6 md:px-14 pb-32 max-w-7xl mx-auto grid lg:grid-cols-12 gap-16">
        <div className="lg:col-span-7 space-y-20">
          <div>
            <p className="font-hand text-clay text-2xl mb-6">i. The house</p>
            <div className="flex flex-wrap gap-2">
              {properties.map((x) => (
                <button key={x.slug} onClick={() => setSlug(x.slug)} className={`px-5 py-3 text-sm font-light border transition-colors ${x.slug === slug ? "bg-ink text-bone border-ink" : "border-ink/25 hover:border-ink"}`}>{x.name}</button>
              ))}
            </div>
          </div>

          <div>
            <p className="font-hand text-clay text-2xl mb-6">ii. The day</p>
            <div className="flex items-center justify-between mb-6">
              <h2 className="font-serif text-4xl font-light">{mons[month.getMonth()]} <span className="text-ink/40">{month.getFullYear()}</span></h2>
              <div className="flex gap-2">
                <button disabled={!canPrev} onClick={() => setMonth(new Date(month.getFullYear(), month.getMonth() - 1, 1))} aria-label="Previous month" className="size-11 rounded-full border border-ink/25 hover:bg-ink hover:text-bone disabled:opacity-25 transition-colors">←</button>
                <button onClick={() => setMonth(new Date(month.getFullYear(), month.getMonth() + 1, 1))} aria-label="Next month" className="size-11 rounded-full border border-ink/25 hover:bg-ink hover:text-bone transition-colors">→</button>
              </div>
            </div>
            <div className="grid grid-cols-7 text-center text-[10px] tracking-[.25em] uppercase text-ink/40 mb-2">
              {["S", "M", "T", "W", "T", "F", "S"].map((d, i) => <span key={i} className="py-2">{d}</span>)}
            </div>
            <div className="grid grid-cols-7 gap-y-1">
              {cells.map((d, i) => d ? (
                <button key={i} disabled={closed(d)} onClick={() => { setDate(d); setSlot(null) }}
                  className={`aspect-square font-serif text-xl transition-all rounded-full ${date && same(d, date) ? "bg-ink text-bone scale-95" : closed(d) ? "text-ink/20 line-through decoration-ink/10" : "hover:bg-clay/20"} ${same(d, today) ? "ring-1 ring-clay" : ""}`}>{d.getDate()}</button>
              ) : <span key={i} />)}
            </div>
            <p className="text-xs text-ink/40 font-light mt-4">Sundays are kept for rest, and some days are already spoken for.</p>
          </div>

          <div className={`transition-opacity duration-700 ${date ? "opacity-100" : "opacity-30 pointer-events-none"}`}>
            <p className="font-hand text-clay text-2xl mb-6">iii. The hour</p>
            <div className="grid sm:grid-cols-2 gap-3">
              {slots.map((s, n) => (
                <button key={s.t} onClick={() => setSlot(n)} className={`text-left p-5 border transition-colors ${slot === n ? "bg-ink text-bone border-ink" : "border-ink/20 hover:border-ink"}`}>
                  <span className="flex justify-between items-baseline"><span className="font-serif text-2xl italic">{s.n}</span><span className="text-xs tracking-widest">{s.t}</span></span>
                  <span className={`text-sm font-light ${slot === n ? "text-bone/60" : "text-ink/50"}`}>{s.note}</span>
                </button>
              ))}
            </div>
          </div>

          <div className={`transition-opacity duration-700 ${slot !== null ? "opacity-100" : "opacity-30 pointer-events-none"}`}>
            <p className="font-hand text-clay text-2xl mb-6">iv. You</p>
            <div className="grid sm:grid-cols-2 gap-8">
              <label className="block"><span className="text-[10px] tracking-[.3em] uppercase text-ink/45">Your name</span>
                <input value={name} onChange={(e) => setName(e.target.value)} className="mt-1 w-full bg-transparent border-b border-ink/30 focus:border-ink outline-none py-2 font-serif text-2xl" /></label>
              <label className="block"><span className="text-[10px] tracking-[.3em] uppercase text-ink/45">Mobile <span className="normal-case tracking-normal">(optional)</span></span>
                <input value={phone} onChange={(e) => setPhone(e.target.value)} inputMode="tel" placeholder="+91" className="mt-1 w-full bg-transparent border-b border-ink/30 focus:border-ink outline-none py-2 font-serif text-2xl" /></label>
            </div>
            <div className="mt-8 space-y-4 border-t border-ink/15 pt-6">
              <label className="flex items-start gap-3 text-sm leading-relaxed">
                <input type="checkbox" checked={callConsent} onChange={(e) => setCallConsent(e.target.checked)} className="mt-1 size-4 shrink-0 accent-clay" />
                <span>I agree that Happy Housing may call me on this number solely to confirm and coordinate this private viewing. If you do not select this, we will not call you.</span>
              </label>
              <label className="flex items-start gap-3 text-sm leading-relaxed">
                <input type="checkbox" checked={whatsAppConsent} onChange={(e) => setWhatsAppConsent(e.target.checked)} className="mt-1 size-4 shrink-0 accent-clay" />
                <span>Optional: Happy Housing may send WhatsApp messages about this viewing. A mobile number is needed.</span>
              </label>
              <label className="flex items-start gap-3 text-sm leading-relaxed">
                <input type="checkbox" checked={updatesConsent} onChange={(e) => setUpdatesConsent(e.target.checked)} className="mt-1 size-4 shrink-0 accent-clay" />
                <span>Optional: send occasional property updates to my mobile number. I can withdraw this permission at any time.</span>
              </label>
              <Link to="/privacy" className="inline-block text-[10px] tracking-[.2em] uppercase text-clay underline underline-offset-4">Manage contact and privacy preferences</Link>
            </div>
            <div className="mt-8 flex items-center gap-6">
              <span className="text-[10px] tracking-[.3em] uppercase text-ink/45">Guests</span>
              <button onClick={() => setGuests(Math.max(1, guests - 1))} className="size-9 rounded-full border border-ink/25" aria-label="Fewer guests">−</button>
              <span className="font-serif text-2xl w-4 text-center">{guests}</span>
              <button onClick={() => setGuests(Math.min(8, guests + 1))} className="size-9 rounded-full border border-ink/25" aria-label="More guests">+</button>
            </div>
            <div className="mt-8 flex flex-wrap gap-2">
              {["Assam tea on arrival", "Car from LGBI Airport", "Meet the architect", "Neighbourhood walk"].map((x) => {
                const on = extras.includes(x)
                return <button key={x} onClick={() => setExtras(on ? extras.filter((e) => e !== x) : [...extras, x])} className={`px-4 py-2 text-sm font-light border transition-colors ${on ? "border-clay bg-clay/15" : "border-ink/20 hover:border-ink"}`}>{on ? "✓ " : ""}{x}</button>
              })}
            </div>
          </div>
        </div>

        <aside className="lg:col-span-5">
          <div className="lg:sticky lg:top-28">
            <div className="relative aspect-[4/3] overflow-hidden">
              <img key={p.slug} src={p.img} alt={p.name} className="absolute inset-0 size-full object-cover page-in" style={{ objectPosition: p.focal }} />
            </div>
            <div className="bg-ink text-bone p-8">
              <p className="text-[10px] tracking-[.3em] uppercase text-clay">Your viewing</p>
              <h3 className="font-serif text-4xl font-light mt-2">{p.name}</h3>
              <p className="text-bone/50 text-sm font-light">{p.place}</p>
              <p className="font-serif italic text-2xl mt-6 min-h-16">
                {date ? `${date.toLocaleDateString("en-IN", { weekday: "long", day: "numeric", month: "long" })}${slot !== null ? `, ${slots[slot].n.toLowerCase()} at ${slots[slot].t}` : ""}` : "Choose a day to begin."}
              </p>
              <button disabled={!ready} onClick={submitViewingRequest} className="mt-6 w-full bg-bone text-ink py-4 text-[11px] tracking-[.3em] uppercase hover:bg-clay hover:text-bone transition-colors disabled:opacity-25 disabled:hover:bg-bone disabled:hover:text-ink">Reserve this viewing</button>
              <p className="text-xs text-bone/40 font-light mt-4 text-center">Phone, WhatsApp and property updates are separate opt-ins. A mobile number is needed only for the channels you select.</p>
            </div>
          </div>
        </aside>
      </section>

      <NextStop to="/studio" title="The Studio" img="/img/studio.png" blurb="Who will be standing beside you at the gate." />
    </div>
  )
}
