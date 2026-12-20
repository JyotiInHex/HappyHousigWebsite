import { Link } from "react-router";
import { bySlug } from "../data";
import { Eyebrow, NextStop, Reveal, Words } from "../components";

const featuredHomes = ["luit-terrace", "rongali-house", "uzanbazar-verandah"].map(
  (slug) => bySlug(slug)!,
);

const services = [
  {
    number: "01",
    name: "PropGPT",
    description:
      "A guided housing assistant that helps you clarify what you need, understand your options and make better-informed decisions.",
    note: "Guidance, without the pressure",
  },
  {
    number: "02",
    name: "Search & Transaction",
    description:
      "Discover relevant homes, compare your shortlist and move towards enquiries and visits when you are ready.",
    note: "Your search, at your pace",
  },
  {
    number: "03",
    name: "Housing Locker",
    description:
      "A dedicated place for important housing documents and records, organised around the decisions and milestones that matter.",
    note: "Your housing life, in one place",
  },
];

const steps = [
  {
    number: "01",
    title: "Tell us what matters",
    text: "Start with your needs, priorities and the kind of life you want your next home to support.",
  },
  {
    number: "02",
    title: "Explore with clarity",
    text: "Review relevant options and keep your shortlist organised as you compare what feels right.",
  },
  {
    number: "03",
    title: "Connect when you choose",
    text: "You decide when to enquire, share your details or take the next step. No surprise introductions.",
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
      <section className="relative min-h-[88svh] overflow-hidden text-bone">
        <img
          src="/img/river.webp"
          alt=""
          data-speed="0.2"
          className="absolute -top-[15%] left-0 h-[130%] w-full object-cover drift"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-ink/45 via-ink/20 to-ink/80" />
        <div className="relative mx-auto flex min-h-[88svh] max-w-[1600px] flex-col justify-end px-6 pb-20 pt-36 md:px-14 md:pb-28">
          <Reveal>
            <p className="mb-6 text-[11px] uppercase tracking-[.4em] text-bone/80">
              A more considered way to find and manage a home
            </p>
            <h1 className="max-w-6xl font-serif text-6xl font-light leading-[.95] md:text-[8.5rem]">
              <Words text="Find your home." em="Not unwanted calls." emClass="text-bone/75" />
            </h1>
            <p className="mt-8 max-w-xl text-base font-light leading-relaxed text-bone/75 md:text-lg">
              Discover, decide and move forward with more clarity — while
              staying in control of your information and every conversation.
            </p>
            <div className="mt-10 flex flex-wrap items-center gap-7">
              <Link
                to="/portfolio"
                className="group inline-flex items-center gap-4 border border-bone/70 px-6 py-4 text-[10px] uppercase tracking-[.3em] transition-colors hover:bg-bone hover:text-ink"
              >
                Explore homes
                <span className="h-px w-8 bg-current transition-all group-hover:w-14" />
              </Link>
              <a
                href="#services"
                className="text-[10px] uppercase tracking-[.3em] text-bone/75 transition-colors hover:text-bone"
              >
                Discover the platform ↓
              </a>
            </div>
          </Reveal>
          <div className="mt-20 flex items-center gap-4 text-[10px] uppercase tracking-[.35em] text-bone/65">
            <span className="scrollline block h-12 w-px bg-bone/70" />
            Built around your choices
          </div>
        </div>
      </section>

      <section className="px-6 py-28 text-center md:px-10 md:py-44">
        <Reveal>
          <Eyebrow>Home, on your terms</Eyebrow>
          <h2 className="mx-auto max-w-5xl font-serif text-4xl font-light leading-[1.12] md:text-7xl">
            Finding a home should feel like a <em className="text-clay">decision</em>,
            not a sales process.
          </h2>
          <p className="mx-auto mt-8 max-w-2xl text-base font-light leading-loose text-ink/65">
            HappyHousing brings the key parts of your housing journey together.
            Get useful guidance, explore homes and keep your important records
            organised — with control over when and how you are contacted.
          </p>
        </Reveal>
      </section>

      <section id="services" className="bg-ink px-6 py-28 text-bone md:px-14 md:py-40">
        <div className="mx-auto max-w-7xl">
          <Reveal>
            <Eyebrow light>One connected housing platform</Eyebrow>
            <div className="grid gap-8 md:grid-cols-12 md:items-end">
              <h2 className="font-serif text-5xl font-light leading-[1.05] md:col-span-7 md:text-7xl">
                Three services.
                <br />
                <em className="text-bone/55">One calmer journey.</em>
              </h2>
              <p className="max-w-md font-light leading-relaxed text-bone/60 md:col-span-4 md:col-start-9">
                From the first question to the important paperwork, the
                experience is designed to keep your next step clear and yours
                to choose.
              </p>
            </div>
          </Reveal>

          <div className="mt-16 grid border-t border-bone/20 md:grid-cols-3">
            {services.map((service) => (
              <Reveal key={service.number} className="border-b border-bone/20 py-9 md:border-b-0 md:border-r md:px-8 md:first:pl-0 md:last:border-r-0 md:last:pr-0">
                <p className="text-[10px] tracking-[.3em] text-clay">{service.number}</p>
                <h3 className="mt-12 font-serif text-4xl font-light md:text-5xl">
                  {service.name}
                </h3>
                <p className="mt-6 min-h-28 max-w-sm font-light leading-relaxed text-bone/60">
                  {service.description}
                </p>
                <p className="mt-8 text-[10px] uppercase tracking-[.25em] text-bone/80">
                  {service.note}
                </p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="px-6 py-28 md:px-14 md:py-40">
        <div className="mx-auto max-w-7xl">
          <Reveal>
            <Eyebrow>The journey</Eyebrow>
            <h2 className="max-w-4xl font-serif text-5xl font-light leading-[1.05] md:text-7xl">
              Clear steps.
              <br />
              <em className="text-clay">Your pace.</em>
            </h2>
          </Reveal>
          <div className="mt-16 grid gap-10 border-t border-ink/15 pt-8 md:grid-cols-3 md:gap-12">
            {steps.map((step) => (
              <Reveal key={step.number}>
                <p className="text-[10px] tracking-[.3em] text-clay">{step.number}</p>
                <h3 className="mt-8 font-serif text-3xl font-light md:text-4xl">
                  {step.title}
                </h3>
                <p className="mt-5 max-w-sm font-light leading-relaxed text-ink/60">
                  {step.text}
                </p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#e9e2d8] px-6 py-28 md:px-14 md:py-40">
        <div className="mx-auto grid max-w-7xl gap-12 md:grid-cols-12 md:items-center">
          <Reveal className="md:col-span-5">
            <Eyebrow>Your information. Your choice.</Eyebrow>
            <h2 className="font-serif text-5xl font-light leading-[1.05] md:text-7xl">
              Your details stay <em className="text-clay">yours.</em>
            </h2>
          </Reveal>
          <Reveal className="md:col-span-5 md:col-start-8">
            <p className="text-lg font-light leading-relaxed text-ink/75">
              Looking for a home should not mean giving up your privacy. HappyHousing
              is being shaped around clear consent and controlled enquiries, so
              you can decide when to share your contact details and when to
              start a conversation.
            </p>
            <p className="mt-6 text-sm font-light leading-relaxed text-ink/55">
              No invented urgency. No assumption that every search is permission
              to call.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="px-6 py-28 md:px-14 md:py-40">
        <div className="mx-auto max-w-7xl">
          <Reveal className="mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <Eyebrow>A considered place to begin</Eyebrow>
              <h2 className="font-serif text-5xl font-light md:text-7xl">
                Homes worth <em className="text-clay">discovering.</em>
              </h2>
            </div>
            <Link
              to="/portfolio"
              className="group inline-flex w-fit items-center gap-4 text-[10px] uppercase tracking-[.3em]"
            >
              View all homes
              <span className="h-px w-10 bg-ink transition-all group-hover:w-16" />
            </Link>
          </Reveal>

          <div className="grid gap-8 md:grid-cols-3">
            {featuredHomes.map((home, index) => (
              <Reveal key={home.slug} delay={index * 100}>
                <Link to={`/portfolio/${home.slug}`} className="group block">
                  <div className="relative aspect-[4/5] overflow-hidden bg-ink/10">
                    <img
                      src={home.img}
                      alt={home.name}
                      className="size-full object-cover transition-transform duration-[1800ms] ease-out group-hover:scale-105"
                      style={{ objectPosition: home.focal }}
                    />
                    <span className="absolute bottom-5 left-5 bg-ink/70 px-3 py-2 text-[9px] uppercase tracking-[.25em] text-bone">
                      {home.area}
                    </span>
                  </div>
                  <div className="flex items-baseline justify-between gap-4 border-b border-ink/20 py-5">
                    <h3 className="font-serif text-3xl font-light">{home.name}</h3>
                    <span className="text-[9px] uppercase tracking-[.2em] text-clay">
                      View home ↗
                    </span>
                  </div>
                  <p className="mt-3 text-sm font-light text-ink/55">{home.kind}</p>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <NextStop
        to="/portfolio"
        eyebrow="Start with what matters to you"
        title="Find your next home"
        img="/img/khanapara.webp"
        blurb="Explore the collection at your own pace."
        title="The Portfolio"
        img="/img/khanapara.webp"
        blurb="Six houses, three collections, one slow afternoon."
      />
    </div>
  );
}
