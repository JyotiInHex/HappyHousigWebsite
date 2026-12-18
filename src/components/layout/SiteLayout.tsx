import { Link, Outlet, ScrollRestoration, useLocation } from "react-router";
import { journey } from "../../data/navigation";
import { useLenisScroll } from "../../hooks/useLenisScroll";
import { useParallaxScroll } from "../../hooks/useParallaxScroll";
import { useSiteMenu } from "../../hooks/useSiteMenu";

export function SiteLayout() {
  const location = useLocation();
  const { open, setOpen, hoveredItem, setHoveredItem } = useSiteMenu(
    location.pathname,
  );

  useLenisScroll(open);
  useParallaxScroll(location.pathname);

  const currentIndex = journey.findIndex(
    (item) =>
      item.to === location.pathname ||
      (item.to === "/portfolio" && location.pathname.startsWith("/portfolio")),
  );
  const currentPage = journey[currentIndex];

  return (
    <div className="min-h-screen font-sans">
      <div
        id="bar"
        className="fixed inset-x-0 top-0 z-[60] h-px origin-left bg-clay"
        style={{ transform: "scaleX(0)" }}
      />
      <div key={`c${location.pathname}`} className="curtain" aria-hidden>
        <span>HappyHousing</span>
      </div>

      <Link
        to="/"
        aria-label="HappyHousing home"
        className="fixed left-4 top-3 z-50 block size-16 overflow-hidden rounded-full bg-white shadow-[0_6px_30px_rgba(0,0,0,.18)] transition-transform duration-700 hover:scale-105 md:left-10 md:size-20"
      >
        <img
          src="/img/logo.png"
          alt="HappyHousing"
          className="size-full scale-[1.12] object-cover"
        />
      </Link>

      <header className="fixed inset-x-0 top-0 z-50 grid grid-cols-3 items-center px-6 py-6 text-bone mix-blend-difference md:px-12">
        <span aria-hidden />
        <p className="hidden justify-self-center text-[11px] tracking-[.3em] uppercase opacity-70 md:block">
          {currentPage ? (
            <>
              <span className="mr-2 font-serif text-sm italic normal-case tracking-normal">
                {currentIndex + 1} / 5
              </span>
              {currentPage.short}
            </>
          ) : (
            ""
          )}
        </p>
        <button
          onClick={() => setOpen(!open)}
          aria-expanded={open}
          aria-label="Menu"
          className="group col-start-3 flex items-center justify-self-end gap-4 text-[11px] tracking-[.3em] uppercase"
        >
          <span>{open ? "Close" : "Menu"}</span>
          <span className="relative block h-2.5 w-7">
            <span
              className={`absolute left-0 right-0 h-px bg-current transition-all duration-700 ${
                open ? "top-1/2 rotate-45" : "top-0 group-hover:w-5"
              }`}
            />
            <span
              className={`absolute right-0 left-0 h-px bg-current transition-all duration-700 ${
                open ? "top-1/2 -rotate-45" : "bottom-0"
              }`}
            />
          </span>
        </button>
      </header>

      <div
        className={`menu-panel fixed inset-0 z-40 bg-ink text-bone ${open ? "open" : ""}`}
        aria-hidden={!open}
        inert={!open}
      >
        <div className="absolute inset-0 hidden md:block">
          {journey.map((item, index) => (
            <img
              key={item.to}
              src={item.img}
              alt=""
              className="absolute right-0 top-0 h-full w-1/2 object-cover transition-all duration-[1400ms] ease-out"
              style={{
                opacity: hoveredItem === index ? 0.55 : 0,
                scale: hoveredItem === index ? "1" : "1.08",
              }}
            />
          ))}
          <div className="absolute inset-y-0 right-0 w-1/2 bg-gradient-to-r from-ink to-transparent" />
        </div>

        <nav
          className="relative flex h-full flex-col justify-center px-8 md:px-24"
          onMouseLeave={() => setHoveredItem(null)}
        >
          {journey.map((item, index) => (
            <Link
              key={item.to}
              to={item.to}
              onMouseEnter={() => setHoveredItem(index)}
              onClick={() => item.to === location.pathname && setOpen(false)}
              className={`menu-item group flex items-baseline gap-6 py-2 transition-opacity duration-500 md:py-3 ${
                hoveredItem !== null && hoveredItem !== index
                  ? "opacity-30"
                  : ""
              }`}
              style={{
                transitionDelay: open ? `${350 + index * 90}ms` : "0ms",
              }}
            >
              <span className="w-6 font-serif text-lg italic text-clay">
                {index + 1}
              </span>
              <span className="font-serif text-5xl tracking-tight transition-transform duration-700 group-hover:translate-x-3 md:text-7xl">
                {item.label}
              </span>
            </Link>
          ))}
          <p
            className="menu-item ml-12 mt-12 font-hand text-lg text-bone/55"
            style={{ transitionDelay: open ? "900ms" : "0ms" }}
          >
            {hoveredItem !== null
              ? journey[hoveredItem].blurb
              : "Take the journey in any order."}
          </p>
        </nav>
      </div>

      <main key={location.pathname} className="page-in">
        <Outlet />
      </main>

      <footer className="bg-ink px-6 py-20 text-bone md:px-14">
        <div className="mx-auto grid max-w-7xl gap-12 md:grid-cols-12">
          <div className="md:col-span-5">
            <p className="font-serif text-4xl">HappyHousing</p>
            <p className="mt-3 max-w-sm font-serif text-xl italic text-bone/60">
              A private collection of homes in Guwahati and the Brahmaputra
              valley.
            </p>
          </div>
          <div className="space-y-4 text-[11px] tracking-[.3em] uppercase md:col-span-4">
            {journey.map((item, index) => (
              <Link
                key={item.to}
                to={item.to}
                className={`link-line block w-fit transition-colors hover:text-clay ${
                  index === currentIndex ? "text-clay" : "text-bone/60"
                }`}
              >
                {index + 1}. {item.label}
              </Link>
            ))}
          </div>
          <div className="text-sm font-light leading-loose text-bone/50 md:col-span-3">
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
