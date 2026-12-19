import { useRef } from "react"
import { motion, useScroll, useTransform } from "motion/react"
import { TextReveal } from "@/components/ui/text-reveal"
import { brand, fmtTime, hours, images, openStatus } from "@/data"
import { cn, photo } from "@/lib/utils"

export function Visit() {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] })
  const inset = useTransform(scrollYProgress, [0, 0.45], [14, 0])
  const clipPath = useTransform(inset, (v) => `inset(${v}% ${v}% ${v}% ${v}% round 12px)`)
  const imgY = useTransform(scrollYProgress, [0, 1], ["-12%", "12%"])
  const today = new Date().getDay()
  const status = openStatus()

  return (
    <section
      id="visite"
      aria-labelledby="visite-title"
      className="wrap grid gap-12 py-[var(--section-gap)] md:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] md:gap-16"
    >
      <div className="flex flex-col">
        <TextReveal as="h2" id="visite-title" text="Horaires et adresse" />

        <address className="mt-[var(--space-xl)] text-[length:var(--text-xl)] leading-snug font-semibold not-italic">
          {brand.address[0]}
          <br />
          {brand.address[1]}
        </address>

        <table className="mt-10 w-full max-w-md border-t border-ink text-left">
          <caption className="sr-only">Horaires d’ouverture</caption>
          <tbody>
            {hours.map((h) => {
              const isToday = h.days.includes(today)
              return (
                <tr key={h.label} className="border-b border-rule">
                  <th scope="row" className={cn("py-3 pr-4 font-normal", isToday && "font-semibold")}>
                    {h.label}
                  </th>
                  <td className={cn("py-3 text-right tabular-nums", isToday && "font-semibold")}>
                    {isToday ? (
                      <span className={cn("tag", status.open ? "tag--in" : "tag--out")}>
                        {h.open ? `${fmtTime(h.open[0])} à ${fmtTime(h.open[1])}` : "Fermé"}
                      </span>
                    ) : h.open ? (
                      `${fmtTime(h.open[0])} à ${fmtTime(h.open[1])}`
                    ) : (
                      "Fermé"
                    )}
                  </td>
                </tr>
              )
            })}
          </tbody>
        </table>

        <div className="mt-10 flex flex-wrap gap-3">
          <a href={brand.mapsHref} target="_blank" rel="noreferrer" className="btn btn--primary">
            Itinéraire
          </a>
          <a href={brand.phoneHref} className="btn">
            {brand.phone}
          </a>
        </div>
      </div>

      <motion.div
        ref={ref}
        style={{ clipPath }}
        className="relative aspect-[4/5] overflow-hidden md:aspect-auto md:min-h-[600px]"
      >
        <motion.img
          src={photo(images.shop)}
          alt="La vitrine de la boulangerie, garnie de viennoiseries"
          width={1400}
          height={1750}
          loading="lazy"
          style={{ y: imgY }}
          className="absolute inset-x-0 top-[-12%] h-[124%] w-full object-cover saturate-[0.85]"
        />
      </motion.div>
    </section>
  )
}
