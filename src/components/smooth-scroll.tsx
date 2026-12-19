import { useEffect, type ReactNode } from "react"
import Lenis from "lenis"

/** Inertial page scrolling. Skipped when the user prefers reduced motion. */
export function SmoothScroll({ children }: { children: ReactNode }) {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return
    const lenis = new Lenis({
      lerp: 0.085,
      wheelMultiplier: 0.9,
      anchors: { offset: -24 },
      autoRaf: true,
    })
    return () => lenis.destroy()
  }, [])

  return <>{children}</>
}
