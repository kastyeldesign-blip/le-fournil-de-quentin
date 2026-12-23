// "Tout est dans le T": a short story about flour grades. When the section comes into view
// it plays by itself: the loaf slides in from the top, the headline rises word by word,
// then the ash-content explainer, then the two flours, T80 and T150. No scroll-jacking:
// everything is readable after one screen. Small screens and reduced motion get the same
// content as a plain stacked section.

import { useRef, type ReactNode } from "react"
import { motion, useInView, useReducedMotion, useScroll, useTransform } from "motion/react"
import { useMediaQuery } from "@/hooks/use-media-query"
import { images } from "@/data"
import { cn } from "@/lib/utils"

const ease = [0.22, 1, 0.36, 1] as const
const breadSrc = `./images/${images.breadInfo}.webp`
const breadAlt = "Pain au levain doré, grigne ouverte, vu de trois quarts"

const headline = [
  { text: "Tout" },
  { text: "est" },
  { text: "dans" },
  { text: "le" },
  { text: "T", accent: true },
]

const copy = {
  beat2Title: "Le chiffre après le T",
  beat2Body:
    "Mesure les minéraux restés dans la farine : on en brûle 100 g et on pèse les cendres. Plus elle garde de son, plus le chiffre monte.",
  beat3Title: "Notre pain marie deux farines.",
  flours: [
    { code: "T80", role: "pour la souplesse,", tone: "text-accent" },
    { code: "T150", role: "pour le goût, les fibres et les minéraux.", tone: "text-secondary" },
  ],
}

const headlineClass =
  "max-w-none text-center font-display text-[clamp(3rem,7.4vw,8rem)] leading-[0.95] font-bold tracking-[var(--tracking-display)]"

function Index({ children }: { children: ReactNode }) {
  return <span className="block text-xs font-semibold text-secondary-ink tabular-nums">{children}</span>
}

function Beat2() {
  return (
    <div>
      <Index>01</Index>
      <h3 className="mt-4">{copy.beat2Title}</h3>
      <p className="mt-4 text-lg leading-[1.55] text-ink-2">{copy.beat2Body}</p>
    </div>
  )
}

function Beat3Intro() {
  return (
    <div>
      <Index>02</Index>
      <h3 className="mt-4">{copy.beat3Title}</h3>
    </div>
  )
}

function Flour({ code, role, tone }: (typeof copy.flours)[number]) {
  return (
    <div className="border-t border-rule pt-4">
      <p
        className={cn(
          "font-display text-[clamp(3.5rem,6vw,5.375rem)] leading-none font-bold tracking-[var(--tracking-display)]",
          tone,
        )}
      >
        {code}
      </p>
      <p className="mt-1 text-ink-2">{role}</p>
    </div>
  )
}

export function BreadInfo() {
  const reduce = useReducedMotion()
  const wide = useMediaQuery("(min-width: 64rem)")
  return (
    <section id="farines" aria-labelledby="farines-title">
      {reduce || !wide ? <BreadInfoStacked animate={!reduce} /> : <BreadInfoReveal />}
    </section>
  )
}

/* ---------- Desktop: one-screen reveal ----------
 * No pin: the section scrolls like any other. When it comes into view the story plays by
 * itself in about two seconds, in the same order as before: the loaf slides in from the
 * top, the headline rises word by word, then the T number, then the two flours. */

const easyEase = [0.33, 0, 0.15, 1] as const

function BreadInfoReveal() {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, amount: 0.45 })
  const play = inView ? "shown" : "hidden"

  // a little life while it scrolls past: the loaf drifts and turns slightly
  const { scrollYProgress: p } = useScroll({ target: ref, offset: ["start end", "end start"] })
  const drift = useTransform(p, [0, 1], ["-6%", "6%"])
  const turn = useTransform(p, [0, 1], [-3, 3])

  const step = (delay: number, from: { x?: number; y?: number }) => ({
    initial: { opacity: 0, x: from.x ?? 0, y: from.y ?? 0 },
    animate: inView ? { opacity: 1, x: 0, y: 0 } : undefined,
    transition: { duration: 0.8, delay, ease },
  })

  const words = [...headline, { text: "." }]

  return (
    <div ref={ref} className="wrap flex min-h-svh flex-col items-center justify-center gap-[clamp(1.5rem,4svh,3rem)] py-[var(--section-gap)]">
      <div className="grid w-full grid-cols-[minmax(0,19.25rem)_minmax(0,1fr)_minmax(0,19.25rem)] items-center gap-12">
        <motion.div {...step(0.85, { x: -48 })}>
          <Beat2 />
        </motion.div>

        <motion.div style={{ y: drift, rotate: turn }} className="mx-auto">
          <motion.img
            src={breadSrc}
            alt={breadAlt}
            width={1200}
            height={1354}
            initial={{ y: "-45%", rotate: -14, opacity: 0 }}
            animate={inView ? { y: "0%", rotate: 0, opacity: 1 } : undefined}
            transition={{ duration: 1.3, ease: easyEase }}
            className="h-[min(56svh,677px)] w-auto"
          />
        </motion.div>

        <div className="flex flex-col gap-6">
          <motion.div {...step(1.05, { x: 48 })}>
            <Beat3Intro />
          </motion.div>
          <motion.div {...step(1.25, { y: 24 })}>
            <Flour {...copy.flours[0]} />
          </motion.div>
          <motion.div {...step(1.4, { y: 24 })}>
            <Flour {...copy.flours[1]} />
          </motion.div>
        </div>
      </div>

      <h2 id="farines-title" className={headlineClass} aria-label="Tout est dans le T.">
        <motion.span aria-hidden initial="hidden" animate={play}>
          {words.map((w, i) => (
            <span key={i}>
              {i > 0 && i < words.length - 1 && " "}
              <span className="-mb-[0.14em] inline-block overflow-hidden pr-[0.04em] pb-[0.14em] align-bottom">
                <motion.span
                  variants={{
                    hidden: { y: "110%", rotate: 4 },
                    shown: { y: "0%", rotate: 0, transition: { duration: 0.9, delay: 0.45 + i * 0.07, ease } },
                  }}
                  className={cn("inline-block origin-bottom-left", "accent" in w && w.accent ? "text-secondary" : undefined)}
                >
                  {w.text}
                </motion.span>
              </span>
            </span>
          ))}
        </motion.span>
      </h2>
    </div>
  )
}

/* ---------- Mobile / reduced motion: stacked, revealed as it enters ---------- */

function Reveal({
  children,
  animate,
  x = 0,
  delay = 0,
}: {
  children: ReactNode
  animate: boolean
  x?: number
  delay?: number
}) {
  if (!animate) return <div>{children}</div>
  return (
    <motion.div
      initial={{ opacity: 0, x, y: x ? 0 : 24 }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, amount: 0.5 }}
      transition={{ duration: 0.9, delay, ease }}
    >
      {children}
    </motion.div>
  )
}

function BreadInfoStacked({ animate }: { animate: boolean }) {
  const img = "mx-auto w-[min(80vw,420px)]"
  return (
    <div className="wrap flex flex-col gap-12 py-[var(--section-gap)]">
      <Reveal animate={animate}>
        <div className="flex flex-col items-center gap-4">
          <h2 id="farines-title" className={headlineClass}>
            Tout est dans le <span className="text-secondary">T</span>.
          </h2>
        </div>
      </Reveal>
      {animate ? (
        <motion.img
          src={breadSrc}
          alt={breadAlt}
          width={1200}
          height={1354}
          loading="lazy"
          initial={{ y: "-30%", rotate: -12, opacity: 0 }}
          whileInView={{ y: "0%", rotate: 0, opacity: 1 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 1.2, ease }}
          className={img}
        />
      ) : (
        <img src={breadSrc} alt={breadAlt} width={1200} height={1354} loading="lazy" className={img} />
      )}
      <div className="grid gap-12 sm:grid-cols-2">
        <Reveal animate={animate} x={-32}>
          <Beat2 />
        </Reveal>
        <div className="flex flex-col gap-6">
          <Reveal animate={animate} x={32}>
            <Beat3Intro />
          </Reveal>
          <Reveal animate={animate} delay={0.1}>
            <Flour {...copy.flours[0]} />
          </Reveal>
          <Reveal animate={animate} delay={0.2}>
            <Flour {...copy.flours[1]} />
          </Reveal>
        </div>
      </div>
    </div>
  )
}
