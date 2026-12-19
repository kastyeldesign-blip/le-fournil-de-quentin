import { ScrollHorizontalGallery } from "@/components/ui/scroll-horizontal-gallery"
import { TextReveal } from "@/components/ui/text-reveal"
import { products } from "@/data"
import { photo } from "@/lib/utils"

type Product = (typeof products)[number]

function ProductCard({ product }: { product: Product }) {
  return (
    <article className="group w-[78vw] sm:w-[44vw] lg:w-[28vw] xl:w-[24vw] 2xl:w-[360px]">
      <div className="photo aspect-[4/5] overflow-hidden">
        <img
          src={photo(product.image)}
          alt={product.name}
          width={900}
          height={1125}
          loading="lazy"
          className="size-full object-cover transition-transform duration-[1.2s] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.06]"
        />
      </div>
      <div className="mt-5 flex items-baseline justify-between gap-4 border-t border-ink pt-4">
        <h3 className="text-[length:var(--text-title)]">{product.name}</h3>
        <span className="shrink-0 font-semibold text-accent tabular-nums">{product.price}</span>
      </div>
      <p className="mt-2 max-w-[38ch] text-ink-2">{product.description}</p>
    </article>
  )
}

export function Products() {
  return (
    <section id="pains" aria-labelledby="pains-title">
      <ScrollHorizontalGallery
        items={products}
        getKey={(p) => p.id}
        renderItem={(p) => <ProductCard product={p} />}
        header={
          <div className="wrap mb-[var(--head-gap)] grid gap-4 md:grid-cols-[minmax(0,1fr)_auto] md:items-end">
            <TextReveal as="h2" id="pains-title" text="Sortis du four ce matin" />
            <p className="max-w-[32ch] text-ink-2">
              Commandez avant 18&nbsp;h, retirez dès l’ouverture le lendemain.
            </p>
          </div>
        }
      />
    </section>
  )
}
