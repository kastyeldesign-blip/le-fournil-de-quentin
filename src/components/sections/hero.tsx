import { useRef } from "react"
import { motion, useScroll, useTransform } from "motion/react"
import { ArrowDown } from "lucide-react"
import { TextReveal } from "@/components/ui/text-reveal"
import { useMediaQuery } from "@/hooks/use-media-query"

const ease = [0.22, 1, 0.36, 1] as const
/** Easy ease (in and out, no overshoot), weighted so it gets moving sooner and lands softly */
const easyEase = [0.33, 0, 0.15, 1] as const

export function Hero() {
  const ref = useRef<HTMLElement>(null)
  // Progress through the hero from the raw page scroll (0 at the very top). A target-based
  // useScroll picked up the page's scroll-padding-top and started ~10% in, dimming the hero at load.
  const { scrollY } = useScroll()
  const scrollYProgress = useTransform(scrollY, (v) => {
    const h = ref.current?.offsetHeight || window.innerHeight
    return Math.min(Math.max(v / h, 0), 1)
  })
  // Desktop only: on phones the drift and turn made the loaf look like it was growing
  const desktop = useMediaQuery("(min-width: 768px)")
  const breadY = useTransform(scrollYProgress, [0, 1], ["0%", "22%"])
  const breadRotate = useTransform(scrollYProgress, [0, 1], [0, 7])
  const contentY = useTransform(scrollYProgress, [0, 1], ["0%", "45%"])
  const contentOpacity = useTransform(scrollYProgress, [0, 0.65], [1, 0])

  return (
    <section
      ref={ref}
      id="top"
      className="on-dark on-accent relative flex h-svh min-h-[640px] flex-col overflow-hidden bg-accent text-paper md:block"
    >
      <motion.div
        style={{ y: contentY, opacity: contentOpacity }}
        className="wrap relative flex justify-center pt-[calc(var(--nav-height)+clamp(2rem,8.1svh,5rem))]"
      >
        <TextReveal
          as="h1"
          trigger="mount"
          delay={0.15}
          text={"Le pain bio,\ncomme à l’aube."}
          className="max-w-none text-center text-[10.4vw] md:text-[clamp(3rem,8.9vw,8rem)] leading-[0.95]"
        />
      </motion.div>

      {/* The loaf pops up from below the fold with an easy ease, over the end of the
          headline (as in the Figma), then drifts down and turns as the page scrolls.
          On phones the page is a column: the loaf fills the space down to the intro (never under
          it) and reaches up over the end of the headline, as on desktop. */}
      <div className="pointer-events-none relative -mt-[clamp(1.75rem,5.2svh,3.5rem)] min-h-0 w-full flex-1 pb-4 md:absolute md:mt-0 md:inset-0 md:mx-auto md:max-w-[var(--container)] md:py-0">
        <motion.div
          style={desktop ? { y: breadY, rotate: breadRotate } : undefined}
          className="flex h-full translate-x-[5%] justify-center md:absolute md:translate-x-0 md:top-[31.5%] md:left-[25.5%] md:block md:h-auto md:w-[69%]"
        >
          <motion.img
            src="./images/bread-hero.webp"
            alt="Pain bio au levain, croûte dorée et grigne ouverte"
            width={1986}
            height={2242}
            fetchPriority="high"
            className="h-full w-auto max-w-[115vw] object-contain md:h-auto md:w-full md:max-w-none"
            initial={{ y: "58%", rotate: 6 }}
            animate={{ y: "0%", rotate: 0 }}
            transition={{ duration: 1.5, delay: 0.25, ease: easyEase }}
          />
        </motion.div>
      </div>

      <motion.div
        style={{ opacity: contentOpacity }}
        className="wrap relative flex flex-col md:absolute md:inset-x-0 md:bottom-0 gap-8 pb-12 md:flex-row md:items-end md:justify-between md:pb-16"
      >
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.7, ease }}
        >
          <p className="max-w-[24ch] text-lg leading-snug text-paper/90 md:text-[length:var(--text-xl)]">
            Levain naturel, beurre AOP, tout façonné à la main chaque nuit.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#pains" className="btn btn--primary">
              Voir nos pains
            </a>
            <a href="#visite" className="btn">
              Horaires et adresse
            </a>
          </div>
        </motion.div>

        <motion.span
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1 }}
          className="hidden items-center gap-2 text-sm text-paper/90 md:flex"
        >
          Défiler
          <motion.span
            animate={{ y: [0, 6, 0] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
          >
            <ArrowDown className="size-4" aria-hidden />
          </motion.span>
        </motion.span>
      </motion.div>
    </section>
  )
}
