import type { ReactNode } from "react"

type EyebrowProps = {
  children: ReactNode
  light?: boolean
}

export function Eyebrow({ children, light = false }: EyebrowProps) {
  return (
    <p className={`text-[11px] tracking-[.35em] uppercase mb-8 ${light ? "text-bone" : "text-clay"}`}>
      {children}
    </p>
  )
}
