// Infinite marquee, pauses on hover and focus. Behaviour modelled on 21st.dev
// "Testimonials with Marquee" (https://21st.dev/@serafimcloud/components/testimonials-with-marquee).

import type { CSSProperties, ReactNode } from "react"
import { cn } from "@/lib/utils"

interface MarqueeProps {
  children: ReactNode
  reverse?: boolean
  /** Seconds for one full loop. */
  duration?: number
  /** Fade the edges (off for solid colour bands). */
  fade?: boolean
  /** Gap between items, a Tailwind gap/padding pair. */
  gapClassName?: string
  className?: string
}

export function Marquee({
  children,
  reverse,
  duration = 45,
  fade = true,
  gapClassName = "gap-5 pr-5",
  className,
}: MarqueeProps) {
  return (
    <div
      className={cn(
        "marquee-host flex overflow-hidden motion-reduce:overflow-x-auto",
        fade &&
          "[mask-image:linear-gradient(to_right,transparent,var(--color-ink)_8%,var(--color-ink)_92%,transparent)]",
        className,
      )}
    >
      <div
        className={cn("marquee flex w-max shrink-0", reverse && "marquee--reverse")}
        style={{ "--marquee-duration": `${duration}s` } as CSSProperties}
      >
        <div className={cn("flex", gapClassName)}>{children}</div>
        <div className={cn("flex", gapClassName)} aria-hidden>
          {children}
        </div>
      </div>
    </div>
  )
}
