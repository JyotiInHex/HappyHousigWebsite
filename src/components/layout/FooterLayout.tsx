import React from "react";
import { journey } from "@/data/navigation";
import { Link } from "react-router";

const FooterLayout = ({ currentIndex }: { currentIndex: number }) => {
  return (
    <footer
      className="bg-ink px-6 py-20 text-bone md:px-14"
      aria-label="Footer"
    >
      <div className="mx-auto grid max-w-7xl gap-12 md:grid-cols-12">
        <div className="md:col-span-5">
          <p className="font-serif text-4xl">HappyHousing</p>
          <p className="mt-3 max-w-sm font-serif text-xl italic text-bone/60">
            A private collection of homes in Guwahati and the Brahmaputra
            valley.
          </p>
        </div>
        <div className="space-y-4 text-[11px] tracking-[.3em] uppercase md:col-span-4">
          {journey.map((item, idx) => (
            <Link
              key={item.to}
              to={item.to}
              className={`link-line block w-fit transition-colors hover:text-clay ${
                idx === currentIndex ? "text-clay" : "text-bone/60"
              }`}
            >
              {idx + 1}. {item.label}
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
  );
};

export default FooterLayout;
