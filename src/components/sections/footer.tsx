// Footer, in the header's art direction: a cobalt field with off-white type that bookends the
// hero, and a top bar that mirrors the navbar (small loaf logo, open tag, Commander pill,
// round back-to-top button). Below: the motto, four columns on a hairline rule, the giant
// "Le Fournil de Quentin" wordmark whose letters rise out of the baseline (behaviour from
// 21st.dev "Giant Wordmark Footer", https://21st.dev/@kedhareswer/components/kiln-wordmark-footer)
// and a plain legal row. It slides over the page like a curtain (see components/curtain.tsx).

import { useLayoutEffect, useRef } from "react"
import { motion, type Variants } from "motion/react"
import { ArrowUp } from "lucide-react"
import { brand, fmtTime, hours, nav, openStatus } from "@/data"
import { Logo } from "@/components/ui/logo"
import { cn } from "@/lib/utils"

const ease = [0.16, 1, 0.3, 1] as const

const reveal: Variants = {
  hidden: { opacity: 0, y: 14 },
  shown: (i: number) => ({ opacity: 1, y: 0, transition: { duration: 0.8, delay: 0.06 * i, ease } }),
}

// Each letter rises out of the baseline, one after another
const letter: Variants = {
  hidden: { y: "118%" },
  shown: (i: number) => ({ y: "0%", transition: { duration: 1, delay: 0.2 + i * 0.04, ease } }),
}

const hoursLines = [
  ...hours.filter((h) => h.open).map((h) => `${h.label} · ${fmtTime(h.open![0])} – ${fmtTime(h.open![1])}`),
  ...hours.filter((h) => !h.open).map((h) => `${h.label} · fermé`),
]

/**
 * Fits a nowrap line of text to its box width, whatever font it ends up in. Visitors without
 * Polymath (most phones) get Epilogue, about 15% wider, which used to run off the screen.
 * On phones it fills 92% of the width so it sits a touch inside the margins.
 */
function useFitWidth<T extends HTMLElement>() {
  const ref = useRef<T>(null)
  useLayoutEffect(() => {
    const el = ref.current
    if (!el) return
    let lastWidth = -1
    const fit = () => {
      const box = el.clientWidth
      if (!box || box === lastWidth) return
      lastWidth = box
      el.style.fontSize = ""
      const base = parseFloat(getComputedStyle(el).fontSize)
      const share = window.matchMedia("(min-width: 768px)").matches ? 1 : 0.92
      // width of the text itself (widest line), not of the box
      const range = document.createRange()
      range.selectNodeContents(el)
      const text = range.getBoundingClientRect().width
      if (!text) return
      const target = (base * box * share) / text
      // on landscape screens keep it from getting so tall that the footer outgrows the screen
      const capped = window.matchMedia("(orientation: landscape)").matches
        ? Math.min(target, window.innerHeight * 0.16)
        : target
      el.style.fontSize = `${capped.toFixed(2)}px`
    }
    fit()
    document.fonts?.ready.then(() => {
      lastWidth = -1
      fit()
    })
    const onResize = () => {
      lastWidth = -1
      fit()
    }
    window.addEventListener("resize", onResize)
    const ro = new ResizeObserver(fit)
    ro.observe(el)
    return () => {
      ro.disconnect()
      window.removeEventListener("resize", onResize)
    }
  }, [])
  return ref
}

function Column({ title, i, children }: { title: string; i: number; children: React.ReactNode }) {
  return (
    <motion.div variants={reveal} custom={i}>
      <h3 className="mb-3 font-body text-sm font-normal tracking-normal text-paper/80">{title}</h3>
      {children}
    </motion.div>
  )
}

export function Footer() {
  const status = openStatus()
  const words = brand.name.split(" ")
  const markRef = useFitWidth<HTMLParagraphElement>()
  let n = 0

  return (
    <motion.footer
      initial="hidden"
      whileInView="shown"
      viewport={{ once: true, amount: 0.15 }}
      className="on-dark on-accent @container relative flex min-h-svh flex-col overflow-hidden bg-accent text-paper shadow-[0_-24px_60px_-20px_rgb(23_42_125/0.35)]"
    >
      <div className="wrap flex flex-1 flex-col pt-[min(2rem,4svh)]">
        {/* Bar: mirrors the navbar */}
        <motion.div variants={reveal} custom={0} className="flex items-center justify-between gap-4">
          <a href="#top" aria-label={`${brand.name}, accueil`} className="inline-flex no-underline">
            <Logo className="h-auto w-[96px]" />
          </a>
          <div className="flex items-center gap-2">
            <span role="status" className={cn("tag hidden sm:inline-flex", status.open ? "tag--in" : "tag--out")}>
              {status.text}
            </span>
            <a href={brand.phoneHref} className="btn btn--primary hidden sm:inline-flex">
              Commander
            </a>
            <a href="#top" aria-label="Revenir en haut de la page" className="btn back-top size-12 rounded-full !p-0">
              <ArrowUp className="size-4" aria-hidden />
            </a>
          </div>
        </motion.div>

        {/* Motto */}
        <motion.p
          variants={reveal}
          custom={1}
          className="max-w-[min(48cqi,43.3rem)] pt-[min(clamp(4rem,8.3cqi,7.5rem),9svh)] pb-[min(clamp(3.5rem,6.7cqi,6rem),7svh)] font-display text-[min(clamp(1.75rem,3.55cqi,3.2rem),5.4svh)] leading-[1.25] font-semibold tracking-normal"
        >
          Du pain chaud tous les matins, depuis {brand.since}.
        </motion.p>

        {/* Four columns on a hairline rule */}
        <div className="grid grid-cols-2 gap-x-6 gap-y-10 border-t border-paper/35 pt-[min(1.75rem,3svh)] md:grid-cols-4 md:gap-x-12">
          <Column title="Adresse" i={2}>
            <p className="leading-relaxed">
              {brand.address[0]}
              <br />
              {brand.address[1]}
              <br />
              <a href={brand.phoneHref} className="link sweep">
                {brand.phone}
              </a>
            </p>
          </Column>
          <Column title="Horaires" i={3}>
            <ul className="space-y-0.5 leading-relaxed">
              {hoursLines.map((l) => (
                <li key={l}>{l}</li>
              ))}
            </ul>
          </Column>
          <Column title="Explorer" i={4}>
            <nav aria-label="Pied de page">
              <ul className="space-y-1.5">
                {nav.map((item) => (
                  <li key={item.href}>
                    <a href={item.href} className="link sweep">
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </Column>
          <Column title="Suivre" i={5}>
            <ul className="space-y-1.5">
              <li>
                <a href={brand.instagram} target="_blank" rel="noreferrer" className="link sweep">
                  Instagram
                </a>
              </li>
              <li>
                <a href="#newsletter" className="link sweep">
                  Newsletter
                </a>
              </li>
            </ul>
          </Column>
        </div>

        {/* Giant wordmark: spans the screen width minus the gutters, whatever the device (143.7px
            at 1440, as in Figma), and sits at the bottom of a footer at least one screen tall. On phones it
            splits into "Le Fournil" / "de Quentin" so it stays big. The CSS size is a first guess;
            useFitWidth then measures the font that actually loaded and fits it to the width. */}
        <p
          ref={markRef}
          aria-hidden
          className="relative left-1/2 mt-auto w-[calc(100cqi_-_2*var(--gutter))] -translate-x-1/2 pt-[min(clamp(3.5rem,6.7cqi,6rem),7svh)] font-display text-[calc((100cqi_-_2_*_var(--gutter))_*_0.17)] md:text-[calc((100cqi_-_2_*_var(--gutter))_*_0.093)] leading-[0.85] font-bold tracking-normal whitespace-nowrap select-none"
        >
          {words.map((w, wi) => (
            <span key={wi}>
              {wi === 2 && <br className="md:landscape:hidden" />}
              {wi > 0 && " "}
              <span className="-mt-[0.25em] inline-block overflow-hidden pt-[0.25em] pb-[0.12em] align-bottom">
                {[...w].map((ch) => {
                  const i = n++
                  return (
                    <motion.span key={i} variants={letter} custom={i} className="inline-block">
                      {ch}
                    </motion.span>
                  )
                })}
              </span>
            </span>
          ))}
        </p>

        {/* Legal row on a hairline */}
        <motion.div
          variants={reveal}
          custom={7}
          className="mt-[min(2.5rem,4svh)] flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-paper/35 pt-[min(1.25rem,2.5svh)] pb-[min(2rem,4svh)] text-sm"
        >
          <span>
            © {new Date().getFullYear()} {brand.name}
          </span>
          <span className="min-w-0 flex-1 basis-full text-paper/85 md:basis-auto">
            Boulangerie artisanale — levain naturel — farines T80 &amp; T150
          </span>
          <span className="flex flex-wrap items-center gap-x-6 gap-y-1 whitespace-nowrap text-paper/90">
            <a href="#top" className="link sweep">
              Mentions légales
            </a>
            <span aria-hidden>—</span>
            <span>Photographies : Unsplash</span>
          </span>
        </motion.div>
      </div>
    </motion.footer>
  )
}
