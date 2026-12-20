import { useRef, useState } from "react";
import { Link } from "react-router";
import { bySlug } from "../data";
import { Eyebrow, NextStop, Reveal, Words } from "../components";

const chapters = ["luit-terrace", "rongali-house", "uzanbazar-verandah"].map(
  (s) => bySlug(s)!,
);
const roman = ["I", "II", "III"];

const styles = [
  {
    k: "Muga & Cane",
    f: "none",
    tint: "rgba(244,239,231,0)",
    cap: "Golden muga silk, handwoven cane, warm teak. Mornings that move slowly.",
  },
  {
    k: "Monsoon Study",
    f: "saturate(.75) brightness(.62) sepia(.5) hue-rotate(-12deg)",
    tint: "rgba(70,34,20,.35)",
    cap: "Dark timber, brass lamps, rain at the glass. A room built for long evenings and low music.",
  },
  {
    k: "Tea Garden",
    f: "hue-rotate(40deg) saturate(.8) brightness(.95)",
    tint: "rgba(90,110,80,.22)",
    cap: "Greens from the estate, honed stone, air you can almost taste.",
  },
  {
    k: "Gamosa White",
    f: "grayscale(.9) brightness(1.12) contrast(.9)",
    tint: "rgba(255,255,255,.2)",
    cap: "Pale walls, a single line of red, and nothing that asks for your attention.",
  },
];

function Imagine() {
  const [i, setI] = useState(0);
  const [busy, setBusy] = useState(false);
  const [prompt, setPrompt] = useState("");
  const t = useRef(0);
  const gen = (n: number) => {
    if (busy) return;
    setBusy(true);
    clearTimeout(t.current);
    t.current = window.setTimeout(() => {
      setI(n);
      setBusy(false);
    }, 1800);
  };
  const s = styles[i];
  return (
    <section className="bg-ink text-bone py-32 md:py-48 px-6 md:px-16">
      <div className="max-w-7xl mx-auto grid md:grid-cols-12 gap-12">
        <div className="md:col-span-4 md:pt-10">
          <Reveal>
            <Eyebrow>Chapter IV · Imagine</Eyebrow>
            <h2 className="font-serif font-light text-5xl md:text-6xl leading-[1.05]">
              Furnish it with <em>a feeling.</em>
            </h2>
            <p className="mt-8 text-bone/60 font-light leading-relaxed">
              Empty rooms are hard to love. Describe a life, and our studio's AI
              will dream the room around it. These are not promises of
              furniture, only of possibility.
            </p>
          </Reveal>
          <Reveal delay={150} className="mt-12">
            {styles.map((x, n) => (
              <button
                key={x.k}
                onClick={() => gen(n)}
                className={`w-full flex items-baseline justify-between border-t border-bone/15 py-4 text-left transition-colors ${n === i && !busy ? "text-bone" : "text-bone/45 hover:text-bone"}`}
              >
                <span className="font-serif text-2xl italic">{x.k}</span>
                <span className="text-[10px] tracking-[.3em] uppercase">
                  {n === i && !busy ? "Now showing" : "Envision"}
                </span>
              </button>
            ))}
            <div className="border-t border-bone/15" />
          </Reveal>
          <Reveal delay={250} className="mt-10">
            <form
              onSubmit={(e) => {
                e.preventDefault();
                gen((i + 1 + Math.floor(Math.random() * 3)) % styles.length);
              }}
              className="flex items-end gap-4 border-b border-bone/30 pb-3 focus-within:border-bone transition-colors"
            >
              <input
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                placeholder="Bihu evenings, a harmonium, family staying late…"
                className="flex-1 bg-transparent outline-none placeholder:text-bone/30 font-serif italic text-xl"
              />
              <button className="text-[10px] tracking-[.3em] uppercase text-clay hover:text-bone transition-colors">
                Dream
              </button>
            </form>
          </Reveal>
        </div>
        <Reveal className="md:col-span-8">
          <div className="relative aspect-[4/3] md:aspect-[16/11] overflow-hidden">
            <img
              src="/img/loft.webp"
              alt="Living room reimagined"
              className="absolute inset-0 size-full object-cover transition-all duration-[1800ms] ease-out"
              style={{
                filter: busy ? "blur(18px) brightness(.5)" : s.f,
                transform: busy ? "scale(1.08)" : "scale(1)",
              }}
            />
            <div
              className="absolute inset-0 transition-colors duration-[1800ms]"
              style={{ background: s.tint }}
            />
            {busy && <div className="absolute inset-0 shimmer" />}
            <div className="absolute left-6 top-6 text-[10px] tracking-[.3em] uppercase bg-ink/50 backdrop-blur px-3 py-2 flex items-center gap-3">
              <span
                className={`size-1.5 rounded-full bg-clay ${busy ? "animate-pulse" : ""}`}
              />
              {busy ? "Composing interior…" : "AI concept · " + s.k}
            </div>
            <div className="absolute inset-x-0 bottom-0 p-6 md:p-10 bg-gradient-to-t from-ink/80 to-transparent">
              <p
                className="font-serif italic text-2xl md:text-3xl max-w-xl font-light transition-opacity duration-700"
                style={{ opacity: busy ? 0 : 1 }}
              >
                {s.cap}
              </p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <div>
      <section className="relative h-screen overflow-hidden text-bone">
        <img
          src="/img/river.webp"
          alt=""
          data-speed="0.2"
          className="absolute -top-[15%] left-0 w-full h-[130%] object-cover drift"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-ink/40 via-ink/10 to-ink/70" />
        <div className="relative h-full flex flex-col justify-end px-6 md:px-14 pb-24 fadeup">
          <p className="text-[11px] tracking-[.4em] uppercase mb-6 opacity-80">
            Homes of Guwahati and the Brahmaputra valley
          </p>
          <h1 className="font-serif font-light text-6xl md:text-[9rem] leading-[.95] max-w-5xl">
            <Words
              text="Find the place"
              em="that finds you."
              emClass="text-bone/80"
            />
          </h1>
          <div className="mt-14 flex items-center gap-4 text-[10px] tracking-[.35em] uppercase">
            <span className="block w-px h-14 bg-bone/70 scrollline" /> Step
            inside
          </div>
        </div>
      </section>

      <section className="py-40 md:py-64 px-6 text-center">
        <Reveal>
          <p className="font-serif font-light text-3xl md:text-6xl leading-[1.2] max-w-4xl mx-auto">
            We do not list properties. We{" "}
            <em className="text-clay">introduce</em> you to houses, one at a
            time, the way you'd introduce a friend.
          </p>
        </Reveal>
      </section>

      {chapters.map((c, n) => (
        <section key={c.slug}>
          <div className="relative h-[110vh] overflow-hidden">
            <img
              src={c.img}
              alt={c.name}
              data-speed="0.18"
              className="absolute -top-[15%] w-full h-[130%] object-cover"
              style={{ objectPosition: c.focal }}
            />
            <div className="absolute inset-0 bg-ink/25" />
            <div
              className={`absolute inset-0 flex flex-col justify-center px-6 md:px-20 text-bone ${n % 2 ? "items-end text-right" : ""}`}
            >
              <Reveal>
                <p className="text-[11px] tracking-[.4em] uppercase mb-6">
                  Chapter {roman[n]} · {c.area}, Guwahati
                </p>
                <h2 className="font-serif font-light text-6xl md:text-9xl">
                  {c.name}
                </h2>
              </Reveal>
            </div>
          </div>
          <div className="px-6 md:px-20 py-32 md:py-44 grid md:grid-cols-12 gap-10 max-w-7xl mx-auto">
            <Reveal
              className={`md:col-span-6 ${n % 2 ? "md:col-start-7" : "md:col-start-2"}`}
            >
              <p className="font-serif italic text-4xl md:text-5xl font-light leading-tight">
                {c.line}
              </p>
            </Reveal>
            <Reveal
              delay={200}
              className={`md:col-span-4 ${n % 2 ? "md:col-start-2 md:row-start-1" : "md:col-start-8"} md:pt-4`}
            >
              <p className="text-ink/65 font-light leading-loose">
                {c.story.split(". ")[0]}.
              </p>
              <p className="mt-8 text-[11px] tracking-[.3em] uppercase text-clay">
                {c.beds} rooms · {c.kind}
              </p>
              <Link
                to={`/portfolio/${c.slug}`}
                className="group inline-flex items-center gap-4 mt-8 text-[11px] tracking-[.3em] uppercase"
              >
                Enter the house{" "}
                <span className="block h-px w-10 bg-ink transition-all duration-500 group-hover:w-20" />
              </Link>
            </Reveal>
          </div>
        </section>
      ))}

      <section className="bg-deep text-bone py-32 md:py-44 px-6 md:px-16">
        <div className="max-w-6xl mx-auto grid md:grid-cols-12 gap-12 items-end">
          <Reveal className="md:col-span-7">
            <Eyebrow light>Our promise</Eyebrow>
            <h2 className="font-serif text-5xl md:text-7xl leading-[1.02]">No repeated calls. <em className="text-mint">You stay in control.</em></h2>
          </Reveal>
          <Reveal delay={150} className="md:col-span-5">
            <p className="text-bone/65 leading-loose">Behind the stories is a simple platform: a housing assistant to guide you, enquiries that only happen with your permission, and a locker for every document along the way.</p>
            <Link to="/platform" className="group inline-flex items-center gap-4 mt-8 text-[11px] tracking-[.3em] uppercase text-mint">See the platform <span className="block h-px w-10 bg-mint transition-all duration-500 group-hover:w-20" /></Link>
          </Reveal>
        </div>
      </section>

      <Imagine />

      <section className="py-32 md:py-48 px-6 text-center">
        <Reveal>
          <Eyebrow>Chapter V · Your curator</Eyebrow>
          <h2 className="font-serif font-light text-4xl md:text-7xl leading-tight max-w-4xl mx-auto">
            Every journey begins with a <em>conversation,</em> not a filter.
          </h2>
          <p className="mt-8 text-ink/65 font-light leading-loose max-w-xl mx-auto">
            Tell us how you want mornings to feel in Guwahati. Your curator will
            answer with no more than three houses.
          </p>
          <Link
            to="/journal"
            className="group inline-flex items-center gap-4 mt-10 text-[11px] tracking-[.3em] uppercase"
          >
            Open the journal{" "}
            <span className="block h-px w-10 bg-ink transition-all duration-500 group-hover:w-20" />
          </Link>
        </Reveal>
      </section>

      <NextStop
        to="/portfolio"
        title="The Portfolio"
        img="/img/khanapara.webp"
        blurb="Six houses, three collections, one slow afternoon."
      />
    </div>
  );
}
