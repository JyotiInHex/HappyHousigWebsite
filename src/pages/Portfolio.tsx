import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router";
import { properties } from "../data";
import { Eyebrow, NextStop, Reveal } from "../components";
import {
  getPropertyPriceInCrores,
  getPropertyYear,
  getSavedPropertySlugs,
  SAVED_PROPERTIES_EVENT,
  toggleSavedProperty,
} from "../utils/savedProperties";

type SortOption = "featured" | "price-low" | "price-high" | "newest";

function matchesSearch(property: (typeof properties)[number], query: string) {
  if (!query.trim()) return true;

  const searchable = [
    property.name,
    property.area,
    property.kind,
    property.place,
    property.line,
    property.story,
    ...property.keywords,
    ...property.features,
  ]
    .join(" ")
    .toLowerCase();

  return searchable.includes(query.trim().toLowerCase());
}

export default function Portfolio() {
  const [query, setQuery] = useState("");
  const [kind, setKind] = useState("all");
  const [area, setArea] = useState("all");
  const [bedrooms, setBedrooms] = useState("any");
  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");
  const [sort, setSort] = useState<SortOption>("featured");
  const [savedOnly, setSavedOnly] = useState(false);
  const [savedSlugs, setSavedSlugs] = useState<string[]>(getSavedPropertySlugs);
  const [compareSlugs, setCompareSlugs] = useState<string[]>([]);
  const [showComparison, setShowComparison] = useState(false);

  useEffect(() => {
    const syncSaved = (event: Event) => {
      const customEvent = event as CustomEvent<string[]>;
      setSavedSlugs(Array.isArray(customEvent.detail) ? customEvent.detail : getSavedPropertySlugs());
    };
    const syncStorage = () => setSavedSlugs(getSavedPropertySlugs());

    window.addEventListener(SAVED_PROPERTIES_EVENT, syncSaved);
    window.addEventListener("storage", syncStorage);
    return () => {
      window.removeEventListener(SAVED_PROPERTIES_EVENT, syncSaved);
      window.removeEventListener("storage", syncStorage);
    };
  }, []);

  const filteredProperties = useMemo(() => {
    const min = minPrice === "" ? null : Number(minPrice);
    const max = maxPrice === "" ? null : Number(maxPrice);

    const results = properties.filter((property) => {
      const price = getPropertyPriceInCrores(property);
      return (
        matchesSearch(property, query) &&
        (kind === "all" || property.kind === kind) &&
        (area === "all" || property.area === area) &&
        (bedrooms === "any" || property.beds >= Number(bedrooms)) &&
        (min === null || price >= min) &&
        (max === null || price <= max) &&
        (!savedOnly || savedSlugs.includes(property.slug))
      );
    });

    if (sort === "price-low") return results.sort((a, b) => getPropertyPriceInCrores(a) - getPropertyPriceInCrores(b));
    if (sort === "price-high") return results.sort((a, b) => getPropertyPriceInCrores(b) - getPropertyPriceInCrores(a));
    if (sort === "newest") return results.sort((a, b) => getPropertyYear(b) - getPropertyYear(a));
    return results;
  }, [area, bedrooms, kind, maxPrice, minPrice, query, savedOnly, savedSlugs, sort]);

  const comparedProperties = properties.filter((property) => compareSlugs.includes(property.slug));

  const toggleCompare = (slug: string) => {
    setCompareSlugs((current) => {
      if (current.includes(slug)) {
        setShowComparison(false);
        return current.filter((item) => item !== slug);
      }
      if (current.length >= 3) return current;
      setShowComparison(false);
      return [...current, slug];
    });
  };

  const resetFilters = () => {
    setQuery("");
    setKind("all");
    setArea("all");
    setBedrooms("any");
    setMinPrice("");
    setMaxPrice("");
    setSort("featured");
    setSavedOnly(false);
  };

  return (
    <div>
      <section className="pt-44 pb-16 px-6 md:px-14 max-w-6xl">
        <Reveal>
          <Eyebrow>2. The Portfolio</Eyebrow>
          <h1 className="font-serif font-light text-6xl md:text-9xl leading-[.95]">
            Find a place <em className="text-clay">to belong.</em>
          </h1>
          <p className="mt-10 text-ink/60 font-light leading-loose max-w-2xl">
            Explore considered homes across Guwahati. Search by neighbourhood, property style or the details that matter to you, then save and compare your shortlist.
          </p>
        </Reveal>
      </section>

      <section className="px-6 md:px-14 pb-28">
        <div className="border-y border-ink/15 py-8 space-y-6">
          <div className="grid md:grid-cols-2 xl:grid-cols-4 gap-4">
            <label className="block">
              <span className="block text-[10px] tracking-[.3em] uppercase text-ink/45 mb-2">Search homes</span>
              <input
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Try “river”, “Khanapara”, “garden”…"
                className="w-full bg-transparent border-b border-ink/30 py-3 outline-none placeholder:text-ink/35 focus:border-ink"
              />
            </label>
            <label className="block">
              <span className="block text-[10px] tracking-[.3em] uppercase text-ink/45 mb-2">Property style</span>
              <select value={kind} onChange={(event) => setKind(event.target.value)} className="w-full bg-transparent border-b border-ink/30 py-3 outline-none">
                <option value="all">All property styles</option>
                {[...new Set(properties.map((property) => property.kind))].map((value) => <option key={value} value={value}>{value}</option>)}
              </select>
            </label>
            <label className="block">
              <span className="block text-[10px] tracking-[.3em] uppercase text-ink/45 mb-2">Neighbourhood</span>
              <select value={area} onChange={(event) => setArea(event.target.value)} className="w-full bg-transparent border-b border-ink/30 py-3 outline-none">
                <option value="all">All neighbourhoods</option>
                {[...new Set(properties.map((property) => property.area))].map((value) => <option key={value} value={value}>{value}</option>)}
              </select>
            </label>
            <label className="block">
              <span className="block text-[10px] tracking-[.3em] uppercase text-ink/45 mb-2">Bedrooms</span>
              <select value={bedrooms} onChange={(event) => setBedrooms(event.target.value)} className="w-full bg-transparent border-b border-ink/30 py-3 outline-none">
                <option value="any">Any number</option>
                <option value="2">2+ bedrooms</option>
                <option value="3">3+ bedrooms</option>
                <option value="4">4+ bedrooms</option>
                <option value="5">5+ bedrooms</option>
                <option value="6">6+ bedrooms</option>
              </select>
            </label>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-[1fr_1fr_1.2fr_auto] gap-4 items-end">
            <label className="block">
              <span className="block text-[10px] tracking-[.3em] uppercase text-ink/45 mb-2">Minimum · ₹ Cr</span>
              <input type="number" min="0" step="0.1" value={minPrice} onChange={(event) => setMinPrice(event.target.value)} placeholder="No minimum" className="w-full bg-transparent border-b border-ink/30 py-3 outline-none placeholder:text-ink/35" />
            </label>
            <label className="block">
              <span className="block text-[10px] tracking-[.3em] uppercase text-ink/45 mb-2">Maximum · ₹ Cr</span>
              <input type="number" min="0" step="0.1" value={maxPrice} onChange={(event) => setMaxPrice(event.target.value)} placeholder="No maximum" className="w-full bg-transparent border-b border-ink/30 py-3 outline-none placeholder:text-ink/35" />
            </label>
            <label className="block">
              <span className="block text-[10px] tracking-[.3em] uppercase text-ink/45 mb-2">Sort by</span>
              <select value={sort} onChange={(event) => setSort(event.target.value as SortOption)} className="w-full bg-transparent border-b border-ink/30 py-3 outline-none">
                <option value="featured">Featured order</option>
                <option value="price-low">Price: low to high</option>
                <option value="price-high">Price: high to low</option>
                <option value="newest">Year: newest first</option>
              </select>
            </label>
            <button type="button" onClick={() => setSavedOnly((value) => !value)} aria-pressed={savedOnly} className={`border px-5 py-3 text-[10px] tracking-[.25em] uppercase transition-colors ${savedOnly ? "bg-ink text-bone border-ink" : "border-ink/30 hover:bg-ink hover:text-bone"}`}>
              Saved homes · {savedSlugs.length}
            </button>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
            <p className="text-xs text-ink/55">{filteredProperties.length} of {properties.length} residences</p>
            <button type="button" onClick={resetFilters} className="text-[10px] tracking-[.25em] uppercase underline underline-offset-4 text-ink/55 hover:text-ink">Clear filters</button>
          </div>
        </div>

        {filteredProperties.length ? (
          <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-x-7 gap-y-14 pt-12">
            {filteredProperties.map((property) => {
              const saved = savedSlugs.includes(property.slug);
              const compared = compareSlugs.includes(property.slug);
              return (
                <article key={property.slug} className="group min-w-0">
                  <div className="relative aspect-[4/5] overflow-hidden bg-ink/10">
                    <Link to={`/portfolio/${property.slug}`} aria-label={`View ${property.name}`} className="absolute inset-0">
                      <img src={property.img} alt={property.name} loading="lazy" className="size-full object-cover transition-transform duration-[1800ms] ease-out group-hover:scale-105" style={{ objectPosition: property.focal }} />
                    </Link>
                    <button type="button" onClick={() => setSavedSlugs(toggleSavedProperty(property.slug))} aria-label={saved ? `Remove ${property.name} from saved homes` : `Save ${property.name}`} aria-pressed={saved} className="absolute top-4 right-4 size-11 rounded-full bg-bone/95 text-ink text-xl hover:bg-ink hover:text-bone transition-colors">
                      {saved ? "♥" : "♡"}
                    </button>
                    <span className="absolute bottom-4 left-4 bg-bone/90 px-3 py-2 text-[9px] tracking-[.2em] uppercase">{property.kind}</span>
                  </div>
                  <div className="flex items-start justify-between gap-4 mt-5">
                    <div>
                      <p className="text-[10px] tracking-[.25em] uppercase text-clay">{property.area}</p>
                      <Link to={`/portfolio/${property.slug}`} className="font-serif text-3xl md:text-4xl font-light leading-tight hover:text-clay transition-colors">{property.name}</Link>
                    </div>
                    <p className="font-serif text-xl whitespace-nowrap">{property.price}</p>
                  </div>
                  <p className="text-sm text-ink/55 font-light mt-2">{property.beds} beds <span className="mx-2">·</span> {property.baths} baths <span className="mx-2">·</span> {property.sqft} sq ft</p>
                  <p className="text-sm text-ink/65 font-light leading-relaxed mt-3">{property.line}</p>
                  <div className="flex items-center justify-between gap-3 mt-5 pt-4 border-t border-ink/15">
                    <Link to={`/portfolio/${property.slug}`} className="text-[10px] tracking-[.25em] uppercase link-line">Explore residence ↗</Link>
                    <label className="flex items-center gap-2 text-[10px] tracking-[.15em] uppercase text-ink/60 cursor-pointer">
                      <input type="checkbox" checked={compared} onChange={() => toggleCompare(property.slug)} disabled={!compared && compareSlugs.length >= 3} className="accent-ink" />
                      Compare
                    </label>
                  </div>
                </article>
              );
            })}
          </div>
        ) : (
          <div className="py-24 text-center">
            <p className="font-serif text-3xl md:text-4xl font-light">No homes match those filters.</p>
            <p className="mt-3 text-sm text-ink/55">Try widening your budget or changing your search.</p>
            <button type="button" onClick={resetFilters} className="mt-7 border border-ink px-6 py-3 text-[10px] tracking-[.25em] uppercase hover:bg-ink hover:text-bone transition-colors">Reset search</button>
          </div>
        )}
      </section>

      {compareSlugs.length > 0 && (
        <aside className="fixed bottom-5 left-1/2 -translate-x-1/2 z-40 w-[calc(100%-2rem)] max-w-3xl bg-ink text-bone shadow-2xl px-5 py-4 flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-[10px] tracking-[.25em] uppercase text-bone/55">Your shortlist · {compareSlugs.length}/3</p>
            <p className="font-serif text-lg">{comparedProperties.map((property) => property.name).join(" · ")}</p>
          </div>
          <div className="flex items-center gap-4">
            <button type="button" onClick={() => { setCompareSlugs([]); setShowComparison(false); }} className="text-[9px] tracking-[.2em] uppercase text-bone/60 hover:text-bone">Clear</button>
            <button type="button" disabled={compareSlugs.length < 2} onClick={() => setShowComparison((value) => !value)} className="bg-bone text-ink px-4 py-3 text-[9px] tracking-[.2em] uppercase disabled:opacity-40 disabled:cursor-not-allowed">
              {showComparison ? "Hide comparison" : "Compare homes"}
            </button>
          </div>
        </aside>
      )}

      {showComparison && comparedProperties.length >= 2 && (
        <section className="px-6 md:px-14 py-20 bg-[#eae3d8]">
          <div className="flex items-end justify-between gap-4 mb-8">
            <div>
              <Eyebrow>Side by side</Eyebrow>
              <h2 className="font-serif text-4xl md:text-6xl font-light">Compare residences.</h2>
            </div>
            <button type="button" onClick={() => setShowComparison(false)} className="text-[10px] tracking-[.2em] uppercase underline underline-offset-4">Close</button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[620px] border-collapse text-left">
              <thead>
                <tr className="border-y border-ink/20">
                  <th className="py-4 pr-5 text-[10px] tracking-[.2em] uppercase text-ink/45 font-normal">Details</th>
                  {comparedProperties.map((property) => <th key={property.slug} className="py-4 px-4 font-serif text-xl md:text-2xl font-light">{property.name}</th>)}
                </tr>
              </thead>
              <tbody>
                {([
                  ["Guide price", (p: (typeof properties)[number]) => p.price],
                  ["Neighbourhood", (p: (typeof properties)[number]) => p.area],
                  ["Property style", (p: (typeof properties)[number]) => p.kind],
                  ["Bedrooms", (p: (typeof properties)[number]) => String(p.beds)],
                  ["Bathrooms", (p: (typeof properties)[number]) => String(p.baths)],
                  ["Interior area", (p: (typeof properties)[number]) => `${p.sqft} sq ft`],
                  ["Setting", (p: (typeof properties)[number]) => p.plot],
                  ["Year", (p: (typeof properties)[number]) => p.year],
                ] as const).map(([label, value]) => (
                  <tr key={label} className="border-b border-ink/15">
                    <th className="py-4 pr-5 text-[10px] tracking-[.15em] uppercase text-ink/50 font-normal">{label}</th>
                    {comparedProperties.map((property) => <td key={property.slug} className="py-4 px-4 font-light">{value(property)}</td>)}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      )}

      <div className="py-24 px-6 text-center">
        <Reveal>
          <p className="font-serif italic text-3xl md:text-4xl max-w-2xl mx-auto font-light">The right home is more than a set of specifications. It should feel like yours.</p>
        </Reveal>
      </div>
      <NextStop to="/journal" title="The Curator's Journal" img="/img/hill.webp" blurb="Describe your ideal Guwahati in your own words." />
    </div>
  );
}
