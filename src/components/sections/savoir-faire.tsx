import StackingCards, { StackingCardItem } from "@/components/ui/stacking-cards"
import { TextReveal } from "@/components/ui/text-reveal"
import { steps } from "@/data"
import { photo } from "@/lib/utils"

export function SavoirFaire() {
  return (
    <section
      id="savoir-faire"
      aria-labelledby="savoir-faire-title"
      className="bg-paper-2 pt-[var(--section-gap)] pb-[var(--section-gap-s)]"
    >
      <div className="wrap">
        <TextReveal as="h2" id="savoir-faire-title" text="Un pain en quatre temps" />
      </div>

      <StackingCards
        role="list"
        totalCards={steps.length}
        scaleMultiplier={0.035}
        className="mt-6"
      >
        {steps.map((step, index) => (
          <StackingCardItem
            key={step.title}
            role="listitem"
            index={index}
            className="top-[var(--nav-height)] h-[calc(100svh-var(--nav-height))] min-h-[560px]"
          >
            <article className="wrap h-[88%] md:h-[82%]">
              <div className="grid h-full grid-rows-[auto_minmax(0,1fr)] gap-6 rounded-card bg-paper p-6 shadow-card md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] md:grid-rows-1 md:gap-10 md:p-10">
                <div className="flex flex-col">
                  <h3 className="text-[length:var(--text-section)] leading-none">{step.title}</h3>
                  <p className="mt-4 max-w-[40ch] text-ink-2 md:text-lg">{step.text}</p>
                  <span
                    aria-hidden
                    className="mt-auto hidden border-t border-ink pt-4 font-display text-[clamp(4rem,9vw,8rem)] leading-none font-bold tracking-[var(--tracking-display)] text-accent tabular-nums md:block"
                  >
                    {String(index + 1).padStart(2, "0")}
                  </span>
                </div>
                <img
                  src={photo(step.image)}
                  alt=""
                  width={1200}
                  height={800}
                  loading="lazy"
                  className="photo size-full min-h-0 object-cover"
                />
              </div>
            </article>
          </StackingCardItem>
        ))}
      </StackingCards>
    </section>
  )
}
