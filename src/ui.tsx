import { useEffect, useRef, useState, type ReactNode } from "react"
import { Link, NavLink, Outlet, ScrollRestoration, useLocation } from "react-router"

export function Reveal({ children, className = "", delay = 0 }: { children: ReactNode; className?: string; delay?: number }) {
  const ref = useRef<HTMLDivElement>(null)
  const [on, setOn] = useState(false)
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => e.isIntersecting && (setOn(true), io.disconnect()), { threshold: 0.12 })
    ref.current && io.observe(ref.current)
    return () => io.disconnect()
  }, [])
  return <div ref={ref} className={`reveal ${on ? "in" : ""} ${className}`} style={{ transitionDelay: `${delay}ms` }}>{children}</div>
}

export const Eyebrow = ({ children, light }: { children: ReactNode; light?: boolean }) => (
  <p className={`text-[11px] tracking-[.35em] uppercase mb-8 ${light ? "text-bone" : "text-clay"}`}>{children}</p>
)

export const journey = [
  { to: "/", label: "The Collection", short: "Collection", blurb: "Begin where the story begins.", img: "/img/river.png" },
  { to: "/portfolio", label: "The Portfolio", short: "Portfolio", blurb: "Wander through houses, collection by collection.", img: "/img/khanapara.png" },
  { to: "/journal", label: "The Curator's Journal", short: "Journal", blurb: "Describe your Guwahati, and we will find its house.", img: "/img/hill.png" },
  { to: "/experience", label: "The Experience", short: "Experience", blurb: "Step inside, privately, at the hour you choose.", img: "/img/heritage.png" },
  { to: "/studio", label: "The Studio", short: "Studio", blurb: "Meet the people who will walk with you.", img: "/img/studio.png" },
]

/** Full-bleed invitation to the next stop in the journey. */
export function NextStop({ to, eyebrow = "Continue the journey", title, img, blurb }: { to: string; eyebrow?: string; title: string; img: string; blurb?: string }) {
  return (
    <Link to={to} className="group relative block h-[70vh] overflow-hidden text-bone">
      <img src={img} alt="" className="absolute inset-0 size-full object-cover transition-transform duration-[2500ms] ease-out group-hover:scale-105" />
      <div className="absolute inset-0 bg-ink/50 group-hover:bg-ink/35 transition-colors duration-1000" />
      <div className="relative h-full flex flex-col items-center justify-center text-center px-6">
        <p className="text-[11px] tracking-[.4em] uppercase mb-6">{eyebrow}</p>
        <h2 className="font-serif font-light text-5xl md:text-8xl">{title}</h2>
        {blurb && <p className="font-serif italic text-2xl mt-6 text-bone/80">{blurb}</p>}
        <span className="mt-10 block h-px w-12 bg-bone transition-all duration-700 group-hover:w-32" />
      </div>
    </Link>
  )
}

export function Layout() {
  const loc = useLocation()
  const [open, setOpen] = useState(false)

  useEffect(() => { setOpen(false) }, [loc.pathname])

  useEffect(() => {
    let raf = 0
    const tick = () => {
      const vh = window.innerHeight
      document.querySelectorAll<HTMLElement>("[data-speed]").forEach((el) => {
        const p = el.parentElement!.getBoundingClientRect()
        el.style.transform = `translate3d(0, ${(p.top + p.height / 2 - vh / 2) * -parseFloat(el.dataset.speed!)}px, 0)`
      })
      const h = document.documentElement
      const bar = document.getElementById("bar")
      if (bar) bar.style.transform = `scaleX(${h.scrollTop / Math.max(1, h.scrollHeight - vh)})`
      raf = 0
    }
    const on = () => { if (!raf) raf = requestAnimationFrame(tick) }
    const t = setTimeout(tick, 50)
    window.addEventListener("scroll", on, { passive: true })
    window.addEventListener("resize", on)
    return () => { clearTimeout(t); window.removeEventListener("scroll", on); window.removeEventListener("resize", on) }
  }, [loc.pathname])

  const idx = journey.findIndex((j) => j.to === loc.pathname)
  const foot = journey.slice(0)

  return (
    <div className="font-sans min-h-screen">
      <div id="bar" className="fixed top-0 inset-x-0 h-px bg-clay origin-left z-[60]" style={{ transform: "scaleX(0)" }} />
      <header className="fixed top-0 inset-x-0 z-50 flex items-center justify-between px-6 md:px-14 py-6 text-bone mix-blend-difference">
        <Link to="/" className="font-serif text-2xl tracking-wide">HappyHousing <span className="hidden sm:inline italic text-base opacity-60 ml-1">Guwahati</span></Link>
        <nav className="hidden lg:flex gap-9 text-[11px] tracking-[.3em] uppercase">
          {journey.map((j, n) => (
            <NavLink key={j.to} to={j.to} end className={({ isActive }) => `transition-opacity hover:opacity-100 ${isActive ? "opacity-100 border-b border-bone pb-1" : "opacity-60"}`}>
              <span className="font-serif italic normal-case tracking-normal mr-2 opacity-60">{n + 1}.</span>{j.short}
            </NavLink>
          ))}
        </nav>
        <button onClick={() => setOpen(!open)} className="lg:hidden text-[11px] tracking-[.3em] uppercase">{open ? "Close" : "Journey"}</button>
      </header>

      {open && (
        <div className="fixed inset-0 z-40 bg-ink text-bone flex flex-col justify-center px-8 gap-6">
          {journey.map((j, n) => (
            <Link key={j.to} to={j.to} className="font-serif text-4xl font-light"><span className="italic text-clay text-xl mr-4">{n + 1}</span>{j.label}</Link>
          ))}
        </div>
      )}

      <main key={loc.pathname} className="page-in"><Outlet /></main>

      <footer className="bg-ink text-bone px-6 md:px-14 py-20">
        <div className="max-w-7xl mx-auto grid md:grid-cols-12 gap-12">
          <div className="md:col-span-5">
            <p className="font-serif text-4xl">HappyHousing</p>
            <p className="font-serif italic text-xl text-bone/60 mt-3 max-w-sm">A private collection of homes in Guwahati and the Brahmaputra valley.</p>
          </div>
          <div className="md:col-span-4 text-[11px] tracking-[.3em] uppercase space-y-4">
            {foot.map((j, n) => (
              <Link key={j.to} to={j.to} className={`block hover:text-clay transition-colors ${n === idx ? "text-clay" : "text-bone/60"}`}>{n + 1}. {j.label}</Link>
            ))}
          </div>
          <div className="md:col-span-3 text-sm text-bone/50 font-light leading-loose">
            By appointment<br />Zoo Road, Guwahati 781005<br />Assam, India<br /><span className="text-bone/70">hello@happyhousing.example</span>
          </div>
        </div>
      </footer>
      <ScrollRestoration />
    </div>
  )
}
