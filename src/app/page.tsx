import type { Metadata } from "next"
import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { HeroSection } from "@/components/home/HeroSection"
import { TrustBadges } from "@/components/home/TrustBadges"
import { ServicesOverview } from "@/components/home/ServicesOverview"
import { ProcessSteps } from "@/components/home/ProcessSteps"
import { TestimonialsSection } from "@/components/home/TestimonialsSection"
import { ServiceAreaMap } from "@/components/home/ServiceAreaMap"
import { Button } from "@/components/ui/button"

export const metadata: Metadata = {
  title: "Tamimi Moving | Professional Moving Company",
  description:
    "Tamimi Moving is a family-owned, licensed & insured moving company. Local moves, long distance, packing, and storage. Get your free quote today.",
}

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <TrustBadges />
      <ServicesOverview />
      <ProcessSteps />
      <TestimonialsSection />
      <ServiceAreaMap />

      {/* Bottom CTA banner */}
      <section className="bg-amber-brand py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-extrabold text-navy mb-4">
            Ready to Make Your Move?
          </h2>
          <p className="text-navy/70 text-lg mb-8 max-w-xl mx-auto">
            Get a free, no-obligation estimate in under 2 minutes. No hidden fees, ever.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button variant="secondary" size="xl" asChild>
              <Link href="/pricing">
                Get Free Quote
                <ArrowRight size={20} />
              </Link>
            </Button>
            <Button variant="outline" size="xl" className="border-navy text-navy hover:bg-navy hover:text-white" asChild>
              <Link href="/book">Book a Move</Link>
            </Button>
          </div>
        </div>
      </section>
    </>
  )
}
