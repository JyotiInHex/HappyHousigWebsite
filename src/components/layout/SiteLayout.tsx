import { Link, Outlet, ScrollRestoration, useLocation } from "react-router";
import { journey } from "../../data/navigation";
import { useLenisScroll } from "../../hooks/useLenisScroll";
import { useParallaxScroll } from "../../hooks/useParallaxScroll";
import { useSiteMenu } from "../../hooks/useSiteMenu";
import HeaderLayout from "./HeaderLayout";
import FooterLayout from "./FooterLayout";
import { LandingLoader } from "../custom/LandingPreloader";
import { useState } from "react";

export function SiteLayout() {
  const location = useLocation();
  const menu = useSiteMenu(location.pathname);

  console.log(menu.open ? "on" : "off");

  useLenisScroll(menu.open);
  useParallaxScroll(location.pathname);

  const currentIndex = journey.findIndex(
    (item) =>
      item.to === location.pathname ||
      (item.to === "/portfolio" && location.pathname.startsWith("/portfolio")),
  );

  return (
    <main className="min-h-screen font-sans">
      <LandingLoader />

      <HeaderLayout />

      <section key={location.pathname} className="page-in" aria-label="Main">
        <Outlet />
      </section>

      <FooterLayout currentIndex={currentIndex} />

      <ScrollRestoration />
    </main>
  );
}
