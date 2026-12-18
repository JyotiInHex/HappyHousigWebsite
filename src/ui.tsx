import { useEffect, useRef, useState, type ReactNode } from "react";
import { Link, Outlet, ScrollRestoration, useLocation } from "react-router";

export function Reveal({
  children,
  className = "",
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [on, setOn] = useState(false);
  useEffect(() => {
    const io = new IntersectionObserver(
      ([e]) => e.isIntersecting && (setOn(true), io.disconnect()),
      { threshold: 0.12 },
    );
    ref.current && io.observe(ref.current);
    return () => io.disconnect();
  }, []);
  return (
    <div
      ref={ref}
      className={`reveal ${on ? "in" : ""} ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
}

/** Headline that rises word-by-word out of a mask. `em` words render in italic. */
export function Words({
  text,
  em,
  delay = 0.2,
  emClass = "",
}: {
  text: string;
  em?: string;
  delay?: number;
  emClass?: string;
}) {
  let i = 0;
  const w = (s: string, cls = "") =>
    s
      .split(" ")
      .filter(Boolean)
      .map((x) => (
        <span key={cls + x + i} className={`word ${cls}`}>
          <span style={{ animationDelay: `${delay + 0.08 * i++}s` }}>
            {x}&nbsp;
          </span>
        </span>
      ));
  return (
    <>
      {w(text)}
      {em && w(em, `italic ${emClass}`)}
    </>
  );
}

export const Eyebrow = ({
  children,
  light,
}: {
  children: ReactNode;
  light?: boolean;
}) => (
  <p
    className={`text-[11px] tracking-[.35em] uppercase mb-8 ${light ? "text-bone" : "text-clay"}`}
  >
    {children}
  </p>
);

export const journey = [
  {
    to: "/",
    label: "The Collection",
    short: "Collection",
    blurb: "Begin where the story begins.",
    img: "/img/river.png",
  },
  {
    to: "/portfolio",
    label: "The Portfolio",
    short: "Portfolio",
    blurb: "Wander through houses, collection by collection.",
    img: "/img/khanapara.png",
  },
  {
    to: "/journal",
    label: "The Curator's Journal",
    short: "Journal",
    blurb: "Describe your Guwahati, and we will find its house.",
    img: "/img/hill.png",
  },
  {
    to: "/experience",
    label: "The Experience",
    short: "Experience",
    blurb: "Step inside, privately, at the hour you choose.",
    img: "/img/heritage.png",
  },
  {
    to: "/studio",
    label: "The Studio",
    short: "Studio",
    blurb: "Meet the people who will walk with you.",
    img: "/img/studio.png",
  },
];

/** Full-bleed invitation to the next stop in the journey. */
export function NextStop({
  to,
  eyebrow = "Continue the journey",
  title,
  img,
  blurb,
}: {
  to: string;
  eyebrow?: string;
  title: string;
  img: string;
  blurb?: string;
}) {
  return (
    <Link
      to={to}
      className="group relative block h-[70vh] overflow-hidden text-bone"
    >
      <img
        src={img}
        alt=""
        className="absolute inset-0 size-full object-cover transition-transform duration-[2500ms] ease-out group-hover:scale-105"
      />
      <div className="absolute inset-0 bg-ink/50 group-hover:bg-ink/35 transition-colors duration-1000" />
      <div className="relative h-full flex flex-col items-center justify-center text-center px-6">
        <p className="text-[11px] tracking-[.4em] uppercase mb-6">{eyebrow}</p>
        <h2 className="font-serif font-light text-5xl md:text-8xl">{title}</h2>
        {blurb && (
          <p className="font-hand text-xl md:text-2xl mt-6 text-bone/85">
            {blurb}
          </p>
        )}
        <span className="mt-10 block h-px w-12 bg-bone transition-all duration-700 group-hover:w-32" />
      </div>
    </Link>
  );
}

export function Layout() {
  const loc = useLocation();
  const [open, setOpen] = useState(false);
  const [hover, setHover] = useState<number | null>(null);

  useEffect(() => {
    setOpen(false);
  }, [loc.pathname]);
  
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const k = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", k);
    return () => window.removeEventListener("keydown", k);
  }, [open]);

  // Damped parallax: each layer eases toward its scroll target for a weighted, physical feel.
  useEffect(() => {
    let raf = 0;
    const cur = new WeakMap<HTMLElement, number>();
    let bar = 0;
    const frame = () => {
      const vh = window.innerHeight;
      let moving = false;
      document.querySelectorAll<HTMLElement>("[data-speed]").forEach((el) => {
        const r = el.parentElement!.getBoundingClientRect();
        if (r.bottom < -200 || r.top > vh + 200) return;
        const target =
          (r.top + r.height / 2 - vh / 2) * -parseFloat(el.dataset.speed!);
        const from = cur.get(el) ?? target;
        const next = from + (target - from) * 0.09;
        if (Math.abs(target - next) > 0.1) moving = true;
        cur.set(el, next);
        el.style.transform = `translate3d(0, ${next.toFixed(2)}px, 0)`;
      });
      const h = document.documentElement;
      const want = h.scrollTop / Math.max(1, h.scrollHeight - vh);
      bar += (want - bar) * 0.15;
      if (Math.abs(want - bar) > 0.0005) moving = true;
      const b = document.getElementById("bar");
      if (b) b.style.transform = `scaleX(${bar})`;
      raf = moving ? requestAnimationFrame(frame) : 0;
    };
    const wake = () => {
      if (!raf) raf = requestAnimationFrame(frame);
    };
    const t = setTimeout(wake, 60);
    window.addEventListener("scroll", wake, { passive: true });
    window.addEventListener("resize", wake);
    return () => {
      clearTimeout(t);
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", wake);
      window.removeEventListener("resize", wake);
    };
  }, [loc.pathname]);

  const idx = journey.findIndex(
    (j) =>
      j.to === loc.pathname ||
      (j.to === "/portfolio" && loc.pathname.startsWith("/portfolio")),
  );
  const current = journey[idx];

  return (
    <div className="font-sans min-h-screen">
      <div
        id="bar"
        className="fixed top-0 inset-x-0 h-px bg-clay origin-left z-[60]"
        style={{ transform: "scaleX(0)" }}
      />
      <div key={"c" + loc.pathname} className="curtain" aria-hidden>
        <span>HappyHousing</span>
      </div>

      <Link
        to="/"
        aria-label="HappyHousing home"
        className="fixed z-50 left-4 md:left-10 top-3 block rounded-full bg-white shadow-[0_6px_30px_rgba(0,0,0,.18)] size-16 md:size-20 overflow-hidden transition-transform duration-700 hover:scale-105"
      >
        <img
          src="/img/logo.png"
          alt="HappyHousing"
          className="size-full object-cover scale-[1.12]"
        />
      </Link>
      <header className="fixed top-0 inset-x-0 z-50 grid grid-cols-3 items-center px-6 md:px-12 py-6 text-bone mix-blend-difference">
        <span aria-hidden />
        <p className="hidden md:block justify-self-center text-[11px] tracking-[.3em] uppercase opacity-70">
          {current ? (
            <>
              <span className="font-serif italic normal-case tracking-normal text-sm mr-2">
                {idx + 1} / 5
              </span>
              {current.short}
            </>
          ) : (
            ""
          )}
        </p>
        <button
          onClick={() => setOpen(!open)}
          aria-expanded={open}
          aria-label="Menu"
          className="group col-start-3 justify-self-end flex items-center gap-4 text-[11px] tracking-[.3em] uppercase"
        >
          <span>{open ? "Close" : "Menu"}</span>
          <span className="relative block w-7 h-2.5">
            <span
              className={`absolute left-0 right-0 h-px bg-current transition-all duration-700 ${open ? "top-1/2 rotate-45" : "top-0 group-hover:w-5"}`}
            />
            <span
              className={`absolute right-0 left-0 h-px bg-current transition-all duration-700 ${open ? "top-1/2 -rotate-45" : "bottom-0"}`}
            />
          </span>
        </button>
      </header>

      <div
        className={`menu-panel ${open ? "open" : ""} fixed inset-0 z-40 bg-ink text-bone`}
        aria-hidden={!open}
        inert={!open}
      >
        <div className="absolute inset-0 hidden md:block">
          {journey.map((j, n) => (
            <img
              key={j.to}
              src={j.img}
              alt=""
              className="absolute right-0 top-0 h-full w-1/2 object-cover transition-all duration-[1400ms] ease-out"
              style={{
                opacity: hover === n ? 0.55 : 0,
                scale: hover === n ? "1" : "1.08",
              }}
            />
          ))}
          <div className="absolute inset-y-0 right-0 w-1/2 bg-gradient-to-r from-ink to-transparent" />
        </div>
        <nav
          className="relative h-full flex flex-col justify-center px-8 md:px-24"
          onMouseLeave={() => setHover(null)}
        >
          {journey.map((j, n) => (
            <Link
              key={j.to}
              to={j.to}
              onMouseEnter={() => setHover(n)}
              onClick={() => j.to === loc.pathname && setOpen(false)}
              className={`menu-item group flex items-baseline gap-6 py-2 md:py-3 transition-opacity duration-500 ${hover !== null && hover !== n ? "opacity-30" : ""}`}
              style={{ transitionDelay: open ? `${350 + n * 90}ms` : "0ms" }}
            >
              <span className="font-serif italic text-clay text-lg w-6">
                {n + 1}
              </span>
              <span className="font-serif text-5xl md:text-7xl tracking-tight transition-transform duration-700 group-hover:translate-x-3">
                {j.label}
              </span>
            </Link>
          ))}
          <p
            className="menu-item mt-12 ml-12 font-hand text-lg text-bone/55"
            style={{ transitionDelay: open ? "900ms" : "0ms" }}
          >
            {hover !== null
              ? journey[hover].blurb
              : "Take the journey in any order."}
          </p>
        </nav>
      </div>

      <main key={loc.pathname} className="page-in">
        <Outlet />
      </main>

      <footer className="bg-ink text-bone px-6 md:px-14 py-20">
        <div className="max-w-7xl mx-auto grid md:grid-cols-12 gap-12">
          <div className="md:col-span-5">
            <p className="font-serif text-4xl">HappyHousing</p>
            <p className="font-serif italic text-xl text-bone/60 mt-3 max-w-sm">
              A private collection of homes in Guwahati and the Brahmaputra
              valley.
            </p>
          </div>
          <div className="md:col-span-4 text-[11px] tracking-[.3em] uppercase space-y-4">
            {journey.map((j, n) => (
              <Link
                key={j.to}
                to={j.to}
                className={`block w-fit link-line hover:text-clay transition-colors ${n === idx ? "text-clay" : "text-bone/60"}`}
              >
                {n + 1}. {j.label}
              </Link>
            ))}
          </div>
          <div className="md:col-span-3 text-sm text-bone/50 font-light leading-loose">
            By appointment
            <br />
            Zoo Road, Guwahati 781005
            <br />
            Assam, India
            <br />
            <span className="text-bone/70">hello@happyhousing.example</span>
          </div>
        </div>
      </footer>
      <ScrollRestoration />
    </div>
  );
}
