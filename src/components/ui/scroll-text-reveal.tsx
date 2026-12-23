// Word-by-word highlight. Behaviour modelled on 21st.dev "Text Scroll Reveal"
// (https://21st.dev/@abushaidislam7/components/text-scroll-reveal), but timed instead of
// scroll-scrubbed: once the paragraph is in view the words light up one after another by
// themselves (about 1.5 s for the manifesto), so nobody has to scroll to read it.

import { useRef } from "react"
import { motion, useInView, useReducedMotion } from "motion/react"
import { cn } from "@/lib/utils"
import { parseEmphasis } from "./text-reveal"

const ease = [0.22, 1, 0.36, 1] as const

interface ScrollTextRevealProps {
  text: string
  className?: string
  emphasisClassName?: string
  /** Total time for the last word to start lighting up, in seconds. */
  duration?: number
}

export function ScrollTextReveal({
  text,
  className,
  emphasisClassName = "",
  duration = 1.4,
}: ScrollTextRevealProps) {
  const ref = useRef<HTMLParagraphElement>(null)
  const reduce = useReducedMotion()
  const inView = useInView(ref, { once: true, amount: 0.5 })
  const words = parseEmphasis(text)
  const step = words.length > 1 ? duration / (words.length - 1) : 0

  return (
    <p ref={ref} className={className} aria-label={text.replace(/\*/g, "")}>
      {words.map((w, i) => (
        <span key={i}>
          <motion.span
            aria-hidden
            className={cn("inline-block", w.em && emphasisClassName)}
            initial={reduce ? false : { opacity: 0.15, y: "0.25em" }}
            animate={inView || reduce ? { opacity: 1, y: "0em" } : undefined}
            transition={{ duration: 0.6, delay: i * step, ease }}
          >
            {w.text}
          </motion.span>{" "}
        </span>
      ))}
    </p>
  )
}
