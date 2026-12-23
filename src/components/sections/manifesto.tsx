import { useEffect, useRef } from "react"
import { animate, motion, useInView, useReducedMotion } from "motion/react"
import { ScrollTextReveal } from "@/components/ui/scroll-text-reveal"
import { stats } from "@/data"

function CountUp({ to, suffix }: { to: number; suffix: string }) {
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true, amount: 0.8 })
  const reduce = useReducedMotion()

  useEffect(() => {
    const el = ref.current
    if (!el || !inView) return
    if (reduce) {
      el.textContent = `${to}${suffix}`
      return
    }
    const controls = animate(0, to, {
      duration: 1.8,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (v) => (el.textContent = `${Math.round(v)}${suffix}`),
    })
    return () => controls.stop()
  }, [inView, reduce, to, suffix])

  return (
    <span ref={ref} aria-label={`${to}${suffix}`}>
      0{suffix}
    </span>
  )
}

export function Manifesto() {
  return (
    <section id="maison" aria-label="La maison" className="on-dark bg-secondary text-paper">
      <div className="wrap pt-[var(--section-gap-l)] pb-[var(--section-gap-s)]">
      <ScrollTextReveal
        className="max-w-[24ch] font-display text-[length:var(--text-display-s)] leading-[1.08] font-bold tracking-[var(--tracking-display)]"
        text="Chaque nuit, à trois heures, nos fours s’allument. Farine de meule, levain nourri depuis soixante ans, beurre AOP Charentes-Poitou. Rien d’autre. Le temps fait le reste."
      />

      <dl className="mt-[var(--space-3xl)] grid gap-10 border-t border-paper/50 pt-10 sm:grid-cols-3">
        {stats.map((s, i) => (
          <motion.div
            key={s.label}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.6 }}
            transition={{ duration: 0.9, delay: i * 0.12, ease: [0.22, 1, 0.36, 1] }}
          >
            <dt className="font-display text-[clamp(3.5rem,6vw,5.5rem)] leading-none font-bold tracking-[var(--tracking-display)] text-paper tabular-nums">
              <CountUp to={s.value} suffix={s.suffix} />
            </dt>
            <dd className="mt-3 max-w-[22ch] font-semibold text-paper">{s.label}</dd>
          </motion.div>
        ))}
      </dl>
      </div>
    </section>
  )
}
