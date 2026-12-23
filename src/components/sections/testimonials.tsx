import { Marquee } from "@/components/ui/marquee"
import { TextReveal } from "@/components/ui/text-reveal"
import { reviews, reviewsAreSamples } from "@/data"

type Review = (typeof reviews)[number]

function ReviewCard({ review }: { review: Review }) {
  return (
    <figure className="flex w-[300px] shrink-0 flex-col justify-between rounded-card border border-rule bg-paper p-7 md:w-[380px]">
      <blockquote className="font-accent text-lg leading-snug font-medium">« {review.quote} »</blockquote>
      <figcaption className="mt-8 text-sm text-ink-2">
        {review.name}, {review.area}
      </figcaption>
    </figure>
  )
}

/** Renders only when data.ts holds real reviews. */
export function Testimonials() {
  if (!reviews.length) return null
  const half = Math.ceil(reviews.length / 2)
  const rows = [reviews.slice(0, half), reviews.slice(half)].filter((r) => r.length)
  return (
    <section
      id="avis"
      aria-labelledby="avis-title"
      className="overflow-hidden py-[var(--section-gap)]"
    >
      <div className="wrap mb-[var(--head-gap)]">
        <TextReveal as="h2" id="avis-title" text="Ce qu’en disent nos clients" />
        {reviewsAreSamples && (
          <p className="mt-4 text-sm text-muted">
            Exemples d’avis, à remplacer par ceux de vos clients.
          </p>
        )}
      </div>
      <div className="space-y-5">
        {rows.map((row, i) => (
          <Marquee key={i} duration={55 + i * 5} reverse={i === 1}>
            {row.concat(row).map((r, j) => (
              <ReviewCard key={j} review={r} />
            ))}
          </Marquee>
        ))}
      </div>
    </section>
  )
}
