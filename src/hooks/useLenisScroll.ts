import { useEffect, useRef } from "react"
import Lenis from "lenis"
import "lenis/dist/lenis.css"

export function useLenisScroll(pathname: string, menuOpen: boolean) {
  const lenisRef = useRef<Lenis | null>(null)

  useEffect(() => {
    const lenis = new Lenis({
      autoRaf: true,
      anchors: true,
      lerp: 0.1,
      smoothWheel: true,
    })

    lenisRef.current = lenis

    return () => {
      lenis.destroy()
      lenisRef.current = null
    }
  }, [])

  useEffect(() => {
    lenisRef.current?.scrollTo(0, { immediate: true })
  }, [pathname])

  useEffect(() => {
    if (menuOpen) lenisRef.current?.stop()
    else lenisRef.current?.start()
  }, [menuOpen])
}
