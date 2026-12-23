// "La newsletter du Fournil": cobalt CTA banner with bread props breaking out of the corners.
// Structure modelled on 21st.dev "NewsletterBanner"
// (https://21st.dev/@abushaidislam7/components/newsletter-banner): one bold colour block,
// a two-line display headline, a single inline email capsule, props tilted out of the edges.
// The props rise in from below with the same easy ease as the hero loaf, then drift on scroll.

import { useId, useRef, useState, type FormEvent } from "react"
import { AnimatePresence, motion, useInView, useScroll, useTransform } from "motion/react"
import { ArrowRight, Check } from "lucide-react"
import { TextReveal } from "@/components/ui/text-reveal"

const ease = [0.22, 1, 0.36, 1] as const
/** Easy ease (in and out, no overshoot), the same curve as the hero loaf */
const easyEase = [0.33, 0, 0.15, 1] as const
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

/**
 * TODO: connect the newsletter service (Brevo, Mailchimp, Sendinblue…).
 * Until then a valid address only shows the thank-you state; nothing is sent.
 */
async function subscribe(_email: string) {
  await new Promise((r) => setTimeout(r, 600))
}

const fadeUp = (delay: number) => ({
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.6 },
  transition: { duration: 0.9, delay, ease },
})

export function Newsletter() {
  const ref = useRef<HTMLDivElement>(null)
  const inputId = useId()
  const errorId = useId()
  const [email, setEmail] = useState("")
  const [state, setState] = useState<"idle" | "sending" | "done">("idle")
  const [error, setError] = useState("")

  // Props start clipped below the banner edge, so their own in-view check would never fire:
  // trigger them from the banner instead.
  const bannerInView = useInView(ref, { once: true, amount: 0.35 })
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] })
  const slicesY = useTransform(scrollYProgress, [0, 1], ["8%", "-8%"])
  const loafY = useTransform(scrollYProgress, [0, 1], ["12%", "-6%"])

  async function onSubmit(e: FormEvent) {
    e.preventDefault()
    if (!EMAIL.test(email.trim())) {
      setError("Vérifiez votre adresse e-mail, elle semble incomplète.")
      return
    }
    setError("")
    setState("sending")
    await subscribe(email.trim())
    setState("done")
  }

  return (
    <section
      id="newsletter"
      aria-labelledby="newsletter-title"
      className="wrap pb-[var(--section-gap)]"
    >
      <div
        ref={ref}
        className="on-dark on-accent relative isolate overflow-hidden rounded-[32px] bg-accent px-6 pt-20 pb-[min(62vw,280px)] text-paper md:px-16 md:pt-[104px] md:pb-[120px]"
      >
        {/* Bread slices, upside down, out of the left edge */}
        <motion.div
          aria-hidden
          style={{ y: slicesY }}
          className="pointer-events-none absolute top-[36.5%] left-[-11.2%] -z-10 hidden w-[36%] md:block"
        >
          <motion.img
            src="./images/nl-slices.webp"
            alt=""
            width={946}
            height={1242}
            loading="lazy"
            className="w-full"
            initial={{ y: "55%", rotate: -8 }}
            animate={bannerInView ? { y: "0%", rotate: 0 } : undefined}
            transition={{ duration: 1.5, ease: easyEase }}
          />
        </motion.div>

        {/* Loaf rising out of the bottom-right corner */}
        <motion.div
          aria-hidden
          style={{ y: loafY }}
          className="pointer-events-none absolute right-[-18%] bottom-[-14%] -z-10 w-[78%] max-w-[420px] md:max-w-none md:top-[57.4%] md:right-auto md:bottom-auto md:left-[58.8%] md:w-[48.1%]"
        >
          <motion.img
            src="./images/nl-loaf.webp"
            alt=""
            width={1263}
            height={1323}
            loading="lazy"
            className="w-full"
            initial={{ y: "60%", rotate: 8 }}
            animate={bannerInView ? { y: "0%", rotate: 0 } : undefined}
            transition={{ duration: 1.5, delay: 0.12, ease: easyEase }}
          />
        </motion.div>

        <div className="mx-auto flex max-w-[56rem] flex-col items-center gap-7 text-center">
          <motion.p
            {...fadeUp(0)}
            className="inline-flex items-center gap-2.5 rounded-full border border-paper/40 bg-paper/14 px-4 pt-[0.6rem] pb-2 font-display text-xs leading-none font-semibold tracking-[0.12em] uppercase"
          >
            <span aria-hidden className="size-2 rounded-full bg-secondary" />
            La newsletter du Fournil
          </motion.p>

          <TextReveal
            as="h2"
            id="newsletter-title"
            step={0.06}
            text={"Des nouvelles toutes chaudes,\nune fois par mois"}
            className="max-w-none text-[clamp(2.375rem,4.6vw,4.125rem)] leading-[1.02]"
          />

          <motion.p
            {...fadeUp(0.25)}
            className="max-w-[36ch] font-accent text-lg leading-[1.45] font-medium text-paper/92 md:text-xl"
          >
            La fournée du moment, les coulisses du fournil et notre jeu du mois. Une lettre par
            mois, rien de plus.
          </motion.p>

          <motion.div {...fadeUp(0.4)} className="w-full max-w-[35rem]">
            <AnimatePresence mode="wait" initial={false}>
              {state === "done" ? (
                <motion.p
                  key="done"
                  role="status"
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.5, ease }}
                  className="flex min-h-16 items-center justify-center gap-3 rounded-[28px] bg-paper px-6 py-3 text-left sm:rounded-full font-semibold text-accent"
                >
                  <span className="grid size-8 shrink-0 place-items-center rounded-full bg-accent text-paper">
                    <Check className="size-4" aria-hidden />
                  </span>
                  Merci ! Votre première lettre arrive avec la prochaine fournée.
                </motion.p>
              ) : (
                <motion.form
                  key="form"
                  noValidate
                  onSubmit={onSubmit}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.3, ease }}
                  className="flex min-h-16 flex-col items-stretch gap-2 rounded-[28px] bg-paper p-2 shadow-[0_18px_40px_-12px_rgb(23_42_125/0.45)] focus-within:outline-2 focus-within:outline-offset-4 focus-within:outline-paper sm:flex-row sm:items-center sm:gap-3 sm:rounded-full sm:pl-6"
                >
                  <label htmlFor={inputId} className="sr-only">
                    Votre adresse e-mail
                  </label>
                  <input
                    id={inputId}
                    type="email"
                    name="email"
                    autoComplete="email"
                    inputMode="email"
                    required
                    placeholder="Votre adresse e-mail"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value)
                      if (error) setError("")
                    }}
                    aria-invalid={!!error}
                    aria-describedby={error ? errorId : undefined}
                    className="min-w-0 flex-1 bg-transparent px-4 py-3 text-[0.9375rem] sm:p-0 text-ink placeholder:text-muted focus:outline-none"
                  />
                  <button
                    type="submit"
                    disabled={state === "sending"}
                    className="group inline-flex h-12 shrink-0 items-center justify-center gap-2.5 rounded-full bg-accent pt-[0.195em] pr-5 pl-6 font-semibold text-paper transition-[background-color,transform] duration-300 ease-[var(--ease-out)] hover:bg-accent-2 active:scale-95 disabled:opacity-70"
                  >
                    {state === "sending" ? "Envoi…" : "Je m’abonne"}
                    <ArrowRight
                      className="size-4 transition-transform duration-300 ease-[var(--ease-out)] group-hover:translate-x-1"
                      aria-hidden
                    />
                  </button>
                </motion.form>
              )}
            </AnimatePresence>
            <p id={errorId} role="alert" className="mt-3 min-h-5 text-sm font-semibold text-paper">
              {error}
            </p>
          </motion.div>

          <motion.ul
            {...fadeUp(0.5)}
            className="-mt-4 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-sm text-paper/85"
          >
            {["1 e-mail par mois", "Recettes & coulisses", "Désinscription en un clic"].map((item, i) => (
              <li key={item} className="flex items-center gap-5">
                {i > 0 && <span aria-hidden className="size-1 rounded-full bg-paper/60" />}
                {item}
              </li>
            ))}
          </motion.ul>
        </div>
      </div>
    </section>
  )
}
