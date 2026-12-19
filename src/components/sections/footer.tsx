import { useRef } from "react"
import { motion, useScroll, useTransform } from "motion/react"
import { brand, nav } from "@/data"

export function Footer() {
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end end"] })
  const y = useTransform(scrollYProgress, [0, 1], ["60%", "0%"])
  const opacity = useTransform(scrollYProgress, [0, 0.6], [0, 1])

  return (
    <footer ref={ref} className="on-dark overflow-hidden bg-ink text-paper">
      <div className="wrap grid gap-10 pt-[var(--section-gap-s)] md:grid-cols-[minmax(0,2fr)_minmax(0,1fr)_minmax(0,1fr)]">
        <p className="max-w-[22ch] text-[length:var(--text-2xl)] leading-tight font-semibold">
          Du pain chaud tous les matins, depuis {brand.since}.
        </p>
        <div>
          <p className="mb-3 text-sm text-paper/70">Adresse</p>
          <p className="leading-relaxed">
            {brand.address[0]}
            <br />
            {brand.address[1]}
            <br />
            <a href={brand.phoneHref} className="link">
              {brand.phone}
            </a>
          </p>
        </div>
        <nav aria-label="Pied de page">
          <p className="mb-3 text-sm text-paper/70">Explorer</p>
          <ul className="space-y-1.5">
            {nav.map((n) => (
              <li key={n.href}>
                <a href={n.href} className="link">
                  {n.label}
                </a>
              </li>
            ))}
            <li>
              <a href={brand.instagram} target="_blank" rel="noreferrer" className="link">
                Instagram
              </a>
            </li>
          </ul>
        </nav>
      </div>

      <motion.p
        aria-hidden
        style={{ y, opacity }}
        className="wrap mt-16 font-display text-butter text-[clamp(3rem,13.6vw,12.25rem)] leading-[0.85] font-bold tracking-[var(--tracking-display)] whitespace-nowrap select-none"
      >
        Maison Levain
      </motion.p>

      <div className="wrap mt-8 flex flex-col gap-2 border-t border-paper/15 py-6 text-sm text-paper/70 md:flex-row md:gap-8">
        <span>© {new Date().getFullYear()} {brand.name}</span>
        <a href="#top" className="link">
          Mentions légales
        </a>
        <span className="md:ml-auto">Photographies : Unsplash</span>
      </div>
    </footer>
  )
}
