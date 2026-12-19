import { useEffect, useRef } from "react";
import Lenis from "lenis";
import "lenis/dist/lenis.css";

export function useLenisScroll(menuOpen: boolean) {
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    const lenis = new Lenis({
      autoRaf: true,
      anchors: true,
      lerp: 0.1,
      smoothWheel: true,
    });

    lenisRef.current = lenis;

    return () => {
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  useEffect(() => {
    const html = document.documentElement;
    const body = document.body;

    if (menuOpen) {

      console.log("open")

      lenisRef.current?.stop();
      body.style.overflow = "hidden";
      html.style.overscrollBehavior = "none"
    } else {

      console.log("close")

      lenisRef.current?.start()
      body.style.overflow = "";
      html.style.overscrollBehavior = ""
    };
  }, [menuOpen]);
}
