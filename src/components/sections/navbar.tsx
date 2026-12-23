import { useEffect, useState } from "react"
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useScroll,
  useSpring,
} from "motion/react"
import { Menu, X } from "lucide-react"
import { brand, nav, openStatus } from "@/data"
import { cn } from "@/lib/utils"
import { Logo } from "@/components/ui/logo"

const ease = [0.22, 1, 0.36, 1] as const

export function Navbar() {
  const { scrollY, scrollYProgress } = useScroll()
  const progress = useSpring(scrollYProgress, { stiffness: 140, damping: 30 })
  const [scrolled, setScrolled] = useState(false)
  const [hidden, setHidden] = useState(false)
  const [open, setOpen] = useState(false)
  const status = openStatus()

  useMotionValueEvent(scrollY, "change", (y) => {
    const prev = scrollY.getPrevious() ?? 0
    setScrolled(y > 40)
    setHidden(y > prev && y > 500)
  })

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false)
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [open])

  const solid = scrolled || open

  return (
    <>
      {/* Scroll progress */}
      <motion.div
        className="fixed inset-x-0 top-0 z-[var(--z-toast)] h-[3px] origin-left bg-accent"
        style={{ scaleX: progress }}
        aria-hidden
      />

      <motion.header
        initial={{ y: "-170%" }}
        animate={{ y: hidden && !open ? "-170%" : "0%" }}
        transition={{ duration: 0.6, ease, delay: scrolled ? 0 : 0.9 }}
        className="fixed inset-x-0 top-0 z-[var(--z-sticky-nav)] px-3 pt-3 md:px-6"
      >
        <nav
          aria-label="Navigation principale"
          className={cn(
            "mx-auto flex max-w-[calc(var(--container)-var(--gutter))] items-center justify-between gap-4 rounded-full py-2 pr-2 pl-5 transition-[background-color,color,box-shadow] duration-500",
            solid
              ? "bg-paper/90 text-ink shadow-card backdrop-blur-md"
              : "on-dark on-accent text-paper",
          )}
        >
          <a
            href="#top"
            aria-label={`${brand.name}, accueil`}
            className="-my-1 inline-flex items-center no-underline"
          >
            <Logo className="h-[29px] w-auto" />
          </a>

          <ul className="hidden items-center gap-8 text-sm lg:flex">
            {nav.map((item) => (
              <li key={item.href}>
                <a href={item.href} className="nav-link">
                  {item.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-2">
            <span
              role="status"
              className={cn("tag hidden sm:inline-flex", status.open ? "tag--in" : "tag--out")}
            >
              {status.text}
            </span>
            <a href={brand.phoneHref} className="btn btn--primary hidden sm:inline-flex">
              Commander
            </a>
            <button
              type="button"
              onClick={() => setOpen((o) => !o)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? "Fermer le menu" : "Ouvrir le menu"}
              className="grid size-[var(--control-height)] place-items-center rounded-full lg:hidden"
            >
              {open ? <X className="size-5" aria-hidden /> : <Menu className="size-5" aria-hidden />}
            </button>
          </div>
        </nav>

        <AnimatePresence>
          {open && (
            <motion.div
              id="mobile-menu"
              initial={{ opacity: 0, y: -12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.35, ease }}
              className="mx-auto mt-2 max-w-[calc(var(--container)-var(--gutter))] rounded-[1.5rem] bg-paper p-6 text-ink shadow-card lg:hidden"
            >
              <ul className="space-y-1">
                {nav.map((item, i) => (
                  <motion.li
                    key={item.href}
                    initial={{ opacity: 0, x: -16 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.05 + i * 0.05, duration: 0.5, ease }}
                  >
                    <a
                      href={item.href}
                      onClick={() => setOpen(false)}
                      className="block py-2 font-display text-3xl font-bold tracking-[var(--tracking-display)] no-underline"
                    >
                      {item.label}
                    </a>
                  </motion.li>
                ))}
              </ul>
              <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-rule pt-6 sm:hidden">
                <span role="status" className={cn("tag", status.open ? "tag--in" : "tag--out")}>
                  {status.text}
                </span>
                <a href={brand.phoneHref} className="btn btn--primary">
                  Commander
                </a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.header>
    </>
  )
}
