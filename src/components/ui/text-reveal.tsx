// Masked word-by-word reveal. Behaviour modelled on 21st.dev "Text Reveal (Mask)"
// (https://21st.dev/@soralabs/components/text-reveal-mask).
// Wrap words in *asterisks* to set them in italic accent.

import { Fragment } from "react"
import { motion, stagger, type Variants } from "motion/react"
import { cn } from "@/lib/utils"

type Tag = "h1" | "h2" | "h3" | "p" | "span"

interface TextRevealProps {
  text: string
  id?: string
  as?: Tag
  className?: string
  emphasisClassName?: string
  delay?: number
  step?: number
  /** "mount" plays on load, "inView" when scrolled into view. */
  trigger?: "mount" | "inView"
}

const word: Variants = {
  hidden: { y: "110%", rotate: 4 },
  show: {
    y: "0%",
    rotate: 0,
    transition: { duration: 1, ease: [0.22, 1, 0.36, 1] },
  },
}

export function parseEmphasis(text: string) {
  let on = false
  return text.split(" ").map((raw) => {
    const starts = raw.startsWith("*")
    const ends = raw.endsWith("*") && raw.length > 1
    if (starts) on = true
    const em = on
    if (ends) on = false
    return { text: raw.replace(/\*/g, ""), em }
  })
}

export function TextReveal({
  text,
  id,
  as = "span",
  className,
  emphasisClassName = "",
  delay = 0,
  step = 0.07,
  trigger = "inView",
}: TextRevealProps) {
  const Tag = as
  const lines = text.split("\n")
  const plain = text.replace(/\*/g, "").replace(/\n/g, " ")

  const container: Variants = {
    hidden: {},
    show: { transition: { delayChildren: stagger(step, { startDelay: delay }) } },
  }

  const play =
    trigger === "mount"
      ? { animate: "show" }
      : { whileInView: "show", viewport: { once: true, amount: 0.5 } }

  return (
    <Tag id={id} className={className} aria-label={plain}>
      <motion.span
        aria-hidden
        className="block"
        initial="hidden"
        variants={container}
        {...play}
      >
        {lines.map((line, li) => (
          <span key={li} className="block">
            {parseEmphasis(line).map((w, wi) => (
              <Fragment key={wi}>
                {wi > 0 && " "}
                <span className="-mb-[0.14em] inline-block overflow-hidden pr-[0.04em] pb-[0.14em] align-bottom">
                  <motion.span
                    variants={word}
                    className={cn("inline-block origin-bottom-left", w.em && emphasisClassName)}
                  >
                    {w.text}
                  </motion.span>
                </span>
              </Fragment>
            ))}
          </span>
        ))}
      </motion.span>
    </Tag>
  )
}
