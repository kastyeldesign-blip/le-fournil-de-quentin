// Curtain footer: the page content stops when its bottom reaches the bottom of the screen
// (sticky with a negative top), and the footer slides up over it like a curtain. While it
// covers the last section, the content recedes a little (scales down), scroll-linked,
// so the hand-over reads as one fluid motion. Pattern in the spirit of 21st.dev "Motion Footer"
// (https://21st.dev/@jahed/components/motion-footer) and "Sticky Content Wrapper"
// (https://21st.dev/@hyperiux/components/sticky-content-wrapper).

import { useLayoutEffect, useRef, useState, type ReactNode } from "react"
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react"

export function Curtain({ children, footer }: { children: ReactNode; footer: ReactNode }) {
  const mainRef = useRef<HTMLElement>(null)
  const footerRef = useRef<HTMLDivElement>(null)
  const reduce = useReducedMotion()
  const [top, setTop] = useState(0)

  // Stick the main content once its bottom edge meets the bottom of the viewport
  useLayoutEffect(() => {
    const main = mainRef.current
    if (!main) return
    const measure = () => setTop(Math.min(0, window.innerHeight - main.offsetHeight))
    measure()
    const ro = new ResizeObserver(measure)
    ro.observe(main)
    window.addEventListener("resize", measure)
    return () => {
      ro.disconnect()
      window.removeEventListener("resize", measure)
    }
  }, [])

  // 0 when the footer's top enters at the bottom of the screen, 1 when it reaches the top
  const { scrollYProgress: p } = useScroll({ target: footerRef, offset: ["start end", "start start"] })
  const scale = useTransform(p, [0, 1], [1, 0.92])

  return (
    <div className="relative">
      <motion.main
        ref={mainRef}
        id="contenu"
        className="sticky"
        style={{
          top,
          scale: reduce ? 1 : scale,
          // scale around the centre of what is on screen while the content is pinned
          transformOrigin: "50% calc(100% - 50svh)",
        }}
      >
        {children}
      </motion.main>
      <div ref={footerRef} className="relative z-10">
        {footer}
      </div>
    </div>
  )
}
