import { useRef } from "react"
import { motion, useScroll, useTransform } from "motion/react"
import { ArrowDown } from "lucide-react"
import { TextReveal } from "@/components/ui/text-reveal"
import { images } from "@/data"
import { photo } from "@/lib/utils"

const ease = [0.22, 1, 0.36, 1] as const

export function Hero() {
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] })
  const imgY = useTransform(scrollYProgress, [0, 1], ["0%", "28%"])
  const imgScale = useTransform(scrollYProgress, [0, 1], [1, 1.12])
  const contentY = useTransform(scrollYProgress, [0, 1], ["0%", "45%"])
  const contentOpacity = useTransform(scrollYProgress, [0, 0.65], [1, 0])

  return (
    <section
      ref={ref}
      id="top"
      className="on-dark relative h-svh min-h-[640px] overflow-hidden bg-ink text-paper"
    >
      <motion.div className="absolute inset-0" style={{ y: imgY, scale: imgScale }}>
        <motion.img
          src={photo(images.hero)}
          alt="Croissants dorés saupoudrés de farine sur une planche sombre"
          width={2000}
          height={1333}
          fetchPriority="high"
          className="size-full object-cover object-[60%_center] saturate-[0.85]"
          initial={{ scale: 1.18, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 2.4, ease }}
        />
      </motion.div>
      <div className="absolute inset-0 bg-linear-to-t from-ink/85 via-ink/30 to-ink/40" />

      <motion.div
        style={{ y: contentY, opacity: contentOpacity }}
        className="wrap relative flex h-full flex-col justify-end pb-16 md:pb-24"
      >
        <TextReveal
          as="h1"
          trigger="mount"
          delay={0.45}
          text={"Le pain,\ncomme à l’aube."}
          className="max-w-none text-[clamp(3rem,9vw,8.5rem)] leading-[0.95]"
        />

        <div className="mt-8 flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 1.1, ease }}
          >
            <p className="max-w-[30ch] text-lg leading-snug text-paper/85 md:text-xl">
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
            transition={{ duration: 1, delay: 1.4 }}
            className="hidden items-center gap-2 text-sm text-paper/80 md:flex"
          >
            Défiler
            <motion.span
              animate={{ y: [0, 6, 0] }}
              transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
            >
              <ArrowDown className="size-4" aria-hidden />
            </motion.span>
          </motion.span>
        </div>
      </motion.div>
    </section>
  )
}
