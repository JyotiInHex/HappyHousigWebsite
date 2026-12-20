import React from "react";
import { DEFAULT_NAV_ITEMS, journey } from "@/data/navigation";
import { useSiteMenu } from "@/hooks/useSiteMenu";
import { Link } from "react-router";
import logoImg from "/img/logo.webp";

const HeaderLayout = () => {
  const { open, setOpen, hoveredItem, setHoveredItem } = useSiteMenu(
    location.pathname,
  );

  return (
    <header aria-label="Header" className="select-none">
      <hr
        id="bar"
        className="fixed inset-x-0 top-0 z-60 h-1 origin-left bg-clay mix-blend-difference"
        style={{ transform: "scaleX(0)" }}
      />

      <div className="fixed inset-x-0 top-0 z-50 flex justify-between items-center px-8 py-6 text-bone ">
        <Link
          to="/"
          aria-label="HappyHousing home"
          className="group  z-50 bg-white flex w-14 h-14 rounded-2xl overflow-hidden"
        >
          <img
            src={logoImg}
            alt="HappyHousing"
            className="size-14 shrink-0 object-contain pointer-events-none select-none"
          />
        </Link>

        <button
          type="button"
          onClick={() => setOpen((prev) => !prev)}
          aria-expanded={open}
          aria-label={open ? "Close menu" : "Open menu"}
          className="group col-start-3 flex cursor-pointer items-center justify-self-end gap-4 bg-white hover:bg-black py-2.5 px-3 rounded-xl outline-0 border ring-0 border-black hover:border-white transition-colors duration-400 ease-linear"
        >
          <span className="h-5 overflow-hidden font-label text-sm font-semibold uppercase text-black group-hover:text-white">
            <span
              className={`flex flex-col transition-transform duration-300 ease-linear motion-reduce:transition-none ${
                open ? "-translate-y-5" : "translate-y-0"
              }`}
            >
              <span className="flex h-5 items-center leading-5">Menu</span>
              <span className="flex h-5 items-center leading-5">Close</span>
            </span>
          </span>

          <span className="relative block h-2.5 w-5" aria-hidden="true">
            <span
              className={`absolute inset-x-0 h-px bg-black group-hover:bg-white transition-all duration-200 motion-reduce:transition-none ${
                open ? "top-1/2 -translate-y-1/2 rotate-45" : "top-0"
              }`}
            />
            <span
              className={`absolute inset-x-0 h-px bg-black group-hover:bg-white transition-all duration-200 motion-reduce:transition-none ${
                open ? "top-1/2 -translate-y-1/2 -rotate-45" : "bottom-0"
              }`}
            />
          </span>
        </button>
      </div>

      <div
        className={`menu-panel fixed inset-0 z-40 text-ink md:p-5 backdrop-blur-sm ${open ? "open" : ""}`}
        aria-hidden={!open}
        inert={!open}
      >
        <nav
          className="relative h-full grid grid-cols-1 md:grid-cols-2 items-end px-8 p-10 md:pb-20 md:px-24 bg-white rounded-2xl"
          onMouseLeave={() => setHoveredItem(null)}
        >
          <div className="w-full">
            {DEFAULT_NAV_ITEMS.slice(0, 5).map((item, index) => (
              <Link
                key={item.to}
                to={item.to}
                onMouseEnter={() => setHoveredItem(index)}
                onClick={() => item.to === location.pathname && setOpen(false)}
                className={`menu-item group py-2 flex items-center gap-6 transition-opacity duration-500 md:py-3 ${
                  hoveredItem !== null && hoveredItem !== index
                    ? "opacity-30"
                    : ""
                }`}
                style={{
                  transitionDelay: open ? `${350 + index * 90}ms` : "0ms",
                }}
              >
                <picture className="w-0 h-18 md:h-30 group-hover:w-30 md:group-hover:w-50 transition-width duration-200 ease-linear">
                  <img
                    key={item.to}
                    src={item.img}
                    className="h-full w-fit object-cover rounded-xl"
                  />
                </picture>

                <h5 className="font-label font-bold text-xl tracking-tight transition-transform duration-700 group-hover:translate-x-3 md:text-7xl min-w-0 truncate">
                  {item.short}
                </h5>
              </Link>
            ))}
          </div>
          <div className="w-full">
            {DEFAULT_NAV_ITEMS.slice(5, 10).map((item, index) => (
              <Link
                key={item.to}
                to={item.to}
                onMouseEnter={() => setHoveredItem(index)}
                onClick={() => item.to === location.pathname && setOpen(false)}
                className={`menu-item group py-2 flex items-center gap-6 transition-opacity duration-500 md:py-3 ${
                  hoveredItem !== null && hoveredItem !== index
                    ? "opacity-30"
                    : ""
                }`}
                style={{
                  transitionDelay: open ? `${350 + index * 90}ms` : "0ms",
                }}
              >
                <picture className="w-0 h-18 md:h-30 group-hover:w-30 md:group-hover:w-50 transition-width duration-200 ease-linear">
                  <img
                    key={item.to}
                    src={item.img}
                    className="h-full w-fit object-cover rounded-xl"
                  />
                </picture>

                <h5 className="font-label font-bold text-xl tracking-tight transition-transform duration-700 group-hover:translate-x-3 md:text-7xl min-w-0 truncate">
                  {item.short}
                </h5>
              </Link>
            ))}
          </div>
          <p
            className="menu-item col-span-2 font-hand text-sm md:text-3xl font-medium text-center text-ink/55"
            style={{ transitionDelay: open ? "900ms" : "0ms" }}
          >
            {hoveredItem !== null
              ? journey[hoveredItem].blurb
              : "Take the journey in any order."}
          </p>
        </nav>

        <div className="hidden md:block relative overflow-hidden rounded-2xl">
          {DEFAULT_NAV_ITEMS.map((item, index) => (
            <img
              key={item.to}
              src={item.img}
              className="absolute inset-0 h-full w-full object-cover transition-all duration-1400 ease-out"
              style={{
                opacity: hoveredItem === index ? 1 : 0,
                scale: hoveredItem === index ? "1" : "1.08",
              }}
            />
          ))}
        </div>
      </div>
    </header>
  );
};

export default HeaderLayout;
