// Scroll-linked word highlight. Behaviour modelled on 21st.dev "Text Scroll Reveal"
// (https://21st.dev/@abushaidislam7/components/text-scroll-reveal).

import { useRef } from "react"
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
  type MotionValue,
} from "motion/react"
import { cn } from "@/lib/utils"
import { parseEmphasis } from "./text-reveal"

interface ScrollTextRevealProps {
  text: string
  className?: string
  emphasisClassName?: string
}

export function ScrollTextReveal({
  text,
  className,
  emphasisClassName = "",
}: ScrollTextRevealProps) {
  const ref = useRef<HTMLParagraphElement>(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 0.85", "end 0.5"],
  })
  const words = parseEmphasis(text)

  return (
    <p ref={ref} className={className} aria-label={text.replace(/\*/g, "")}>
      {words.map((w, i) => (
        <Word
          key={i}
          progress={scrollYProgress}
          range={[i / words.length, (i + 1) / words.length]}
          static={!!reduce}
          className={cn(w.em && emphasisClassName)}
        >
          {w.text}
        </Word>
      ))}
    </p>
  )
}

function Word({
  children,
  progress,
  range,
  static: isStatic,
  className,
}: {
  children: string
  progress: MotionValue<number>
  range: [number, number]
  static: boolean
  className?: string
}) {
  const opacity = useTransform(progress, range, [0.15, 1])
  const y = useTransform(progress, range, ["0.25em", "0em"])
  return (
    <>
      <motion.span
        aria-hidden
        className={cn("inline-block", className)}
        style={isStatic ? undefined : { opacity, y }}
      >
        {children}
      </motion.span>{" "}
    </>
  )
}
