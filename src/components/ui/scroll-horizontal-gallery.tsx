// Adapted from 21st.dev — Scroll Horizontal Gallery by motion.dev
// https://21st.dev/@motiondotdev/components/motion-scroll-horizontal
// Changes: page (window) scroll instead of an inner scroller, track width
// measured at runtime, items passed as props, reduced-motion fallback.

import { useLayoutEffect, useRef, useState, type ReactNode } from "react"
import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "motion/react"

import { cn } from "@/lib/utils"

interface ScrollHorizontalGalleryProps<T> {
  items: T[]
  renderItem: (item: T, index: number) => ReactNode
  getKey: (item: T) => string
  header?: ReactNode
  className?: string
}

export function ScrollHorizontalGallery<T>({
  items,
  renderItem,
  getKey,
  header,
  className,
}: ScrollHorizontalGalleryProps<T>) {
  const reduce = useReducedMotion()
  const targetRef = useRef<HTMLDivElement>(null)
  const trackRef = useRef<HTMLDivElement>(null)
  const [distance, setDistance] = useState(0)

  useLayoutEffect(() => {
    const track = trackRef.current
    if (!track) return
    const measure = () =>
      setDistance(Math.max(0, track.scrollWidth - window.innerWidth))
    measure()
    const ro = new ResizeObserver(measure)
    ro.observe(track)
    window.addEventListener("resize", measure)
    return () => {
      ro.disconnect()
      window.removeEventListener("resize", measure)
    }
  }, [])

  const { scrollYProgress } = useScroll({
    target: targetRef,
    offset: ["start start", "end end"],
  })
  const x = useTransform(scrollYProgress, [0, 1], [0, -distance])
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30 })

  if (reduce) {
    return (
      <div className={cn("py-24", className)}>
        {header}
        <div className="flex gap-6 overflow-x-auto px-[var(--gutter)] pb-6">
          {items.map((item, i) => (
            <div key={getKey(item)}>{renderItem(item, i)}</div>
          ))}
        </div>
      </div>
    )
  }

  return (
    <div
      ref={targetRef}
      className={cn("relative", className)}
      style={{ height: `calc(100svh + ${distance}px)` }}
    >
      <div className="sticky top-0 flex h-svh flex-col justify-center overflow-hidden">
        {header}
        <motion.ul
          ref={trackRef as React.Ref<HTMLUListElement>}
          style={{ x }}
          className="flex w-max gap-6 pr-[var(--gutter)] pl-[max(var(--gutter),calc((100%-var(--container))/2+var(--gutter)))] md:gap-8"
        >
          {items.map((item, i) => (
            <li key={getKey(item)}>{renderItem(item, i)}</li>
          ))}
        </motion.ul>
        <div className="wrap mt-10" aria-hidden>
          <div className="h-px bg-rule">
            <motion.div className="h-full origin-left bg-ink" style={{ scaleX: progress }} />
          </div>
        </div>
      </div>
    </div>
  )
}
