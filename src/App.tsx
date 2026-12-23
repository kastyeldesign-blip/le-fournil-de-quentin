import { MotionConfig } from "motion/react"
import { SmoothScroll } from "@/components/smooth-scroll"
import { Navbar } from "@/components/sections/navbar"
import { Hero } from "@/components/sections/hero"
import { Manifesto } from "@/components/sections/manifesto"
import { BreadInfo } from "@/components/sections/bread-info"
import { Products } from "@/components/sections/products"
import { SavoirFaire } from "@/components/sections/savoir-faire"
import { Testimonials } from "@/components/sections/testimonials"
import { Visit } from "@/components/sections/visit"
import { Newsletter } from "@/components/sections/newsletter"
import { Footer } from "@/components/sections/footer"
import { Curtain } from "@/components/curtain"

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <SmoothScroll>
        <div>
          <a
            href="#contenu"
            className="btn btn--primary sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[var(--z-toast)]"
          >
            Aller au contenu
          </a>
          <Navbar />
          {/* The footer slides up over the page like a curtain */}
          <Curtain footer={<Footer />}>
            <Hero />
            <Testimonials />
            <Manifesto />
            <BreadInfo />
            <Products />
            <SavoirFaire />
            <Visit />
            <Newsletter />
          </Curtain>
        </div>
      </SmoothScroll>
    </MotionConfig>
  )
}
