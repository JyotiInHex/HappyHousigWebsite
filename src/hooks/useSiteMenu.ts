import { useEffect, useState } from "react"

export function useSiteMenu(pathname: string) {
  const [open, setOpen] = useState(false)
  const [hoveredItem, setHoveredItem] = useState<number | null>(null)

  useEffect(() => {
    setOpen(false)
    setHoveredItem(null)
  }, [pathname])

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : ""

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false)
    }

    window.addEventListener("keydown", handleKeyDown)
    return () => {
      document.body.style.overflow = ""
      window.removeEventListener("keydown", handleKeyDown)
    }
  }, [open])

  return { open, setOpen, hoveredItem, setHoveredItem }
}
