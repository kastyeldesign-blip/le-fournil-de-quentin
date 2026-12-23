import { Fragment } from "react"
import { Wheat } from "lucide-react"
import { Marquee } from "@/components/ui/marquee"
import { products } from "@/data"

/** A butter-yellow ribbon of the day's bakes, tilted like a shop awning strip. */
export function Ticker() {
  return (
    <div aria-hidden className="overflow-x-clip pt-[var(--space-xl)] pb-[var(--space-2xl)]">
      <div className="-mx-[4%] -rotate-2 bg-secondary py-5 text-ink md:py-7">
        <Marquee fade={false} duration={38} gapClassName="items-center gap-8 pr-8 md:gap-12 md:pr-12">
          {products.map((p) => (
            <Fragment key={p.id}>
              <span className="font-display text-[clamp(2rem,4.6vw,4.25rem)] leading-none font-bold tracking-[var(--tracking-display)] whitespace-nowrap">
                {p.name}
              </span>
              <Wheat className="size-[clamp(1.75rem,3.4vw,3rem)] shrink-0 text-accent" strokeWidth={2.25} />
            </Fragment>
          ))}
        </Marquee>
      </div>
    </div>
  )
}
