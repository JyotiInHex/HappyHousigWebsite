import { Link } from "react-router"

type NextStopProps = {
  to: string
  eyebrow?: string
  title: string
  img: string
  blurb?: string
}

/** Full-bleed invitation to the next stop in the journey. */
export function NextStop({
  to,
  eyebrow = "Continue the journey",
  title,
  img,
  blurb,
}: NextStopProps) {
  return (
    <Link to={to} className="group relative block h-[70vh] overflow-hidden text-bone">
      <img
        src={img}
        alt=""
        className="absolute inset-0 size-full object-cover transition-transform duration-[2500ms] ease-out group-hover:scale-105"
      />
      <div className="absolute inset-0 bg-ink/50 transition-colors duration-1000 group-hover:bg-ink/35" />
      <div className="relative flex h-full flex-col items-center justify-center px-6 text-center">
        <p className="mb-6 text-[11px] tracking-[.4em] uppercase">{eyebrow}</p>
        <h2 className="font-serif text-5xl font-light md:text-8xl">{title}</h2>
        {blurb && <p className="mt-6 font-hand text-xl text-bone/85 md:text-2xl">{blurb}</p>}
        <span className="mt-10 block h-px w-12 bg-bone transition-all duration-700 group-hover:w-32" />
      </div>
    </Link>
  )
}
