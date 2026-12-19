import React from "react";
import { Link } from "react-router";

type Props = {
  to?: string;
  logo?: {
    url?: string;
    text?: string;
  };
};

const LogoContent = ({
  to = "/",
  logo = { url: "/img/logo.png", text: "HappyHousing" },
}: Props) => {
  return (
    <>
      <Link
        to={to}
        className="w-16 h-16 bg-white rounded-2xl overflow-hidden flex flex-col border-2 border-zinc-500/30 ring-3 ring-zinc-300/20"
      >
        <img
          src={logo.url ? logo.url : ""}
          alt={String((logo.text ?? "").toLowerCase())}
          className="size-30 object-cover pointer-events-none select-none my-auto mx-auto "
        />
      </Link>
      {Boolean(logo.text) && <span className="mt-3 text-5xl font-medium font-serif text-white drop-shadow-md">{logo.text}</span>}
    </>
  );
};

export default LogoContent;
