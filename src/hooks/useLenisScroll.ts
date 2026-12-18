import { useEffect, useRef } from "react"
import Lenis from "lenis"
import "lenis/dist/lenis.css"

export function useLenisScroll(menuOpen: boolean) {
  const lenisRef = useRef<Lenis | null>(null)

  useEffect(() => {
    const lenis = new Lenis({
      autoRaf: true,
      anchors: true,
      lerp: 0.1,
      smoothWheel: true,
      stopInertiaOnNavigate: true,
    })

    lenisRef.current = lenis

    return () => {
      lenis.destroy()
      lenisRef.current = null
    }
  }, [])

  useEffect(() => {
    if (menuOpen) lenisRef.current?.stop()
    else lenisRef.current?.start()
  }, [menuOpen])
}
