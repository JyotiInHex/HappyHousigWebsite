import React from "react";
import { journey } from "@/data/navigation";
import { useSiteMenu } from "@/hooks/useSiteMenu";
import { Link } from "react-router";
import LogoContent from "../custom/LogoContent";

const HeaderLayout = ({ currentIndex }: { currentIndex: number }) => {
  const { open, setOpen, hoveredItem, setHoveredItem } = useSiteMenu(
    location.pathname,
  );

  const currentPage = journey[currentIndex];

  return (
    <header aria-label="Header">
      <div
        id="bar"
        className="fixed inset-x-0 top-0 z-60 h-px origin-left bg-clay"
        style={{ transform: "scaleX(0)" }}
      />

      <div className="fixed inset-x-0 top-0 z-50 grid grid-cols-3 items-center px-6 py-6 text-bone mix-blend-difference md:px-12">
        <Link
          to="/"
          aria-label="HappyHousing home"
          className="group fixed left-4 top-3 z-50 bg-white flex w-14 h-14 rounded-2xl overflow-hidden"
        >
          <img
            src="/img/logo.png"
            alt="HappyHousing"
            className="size-14 shrink-0 object-contain pointer-events-none select-none"
          />
        </Link>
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
      </div>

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
    </header>
  );
};

export default HeaderLayout;
