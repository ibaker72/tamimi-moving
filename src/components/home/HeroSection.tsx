import Link from "next/link"
import Image from "next/image"
import { ArrowRight, Phone, Shield, Star, Truck } from "lucide-react"
import { Button } from "@/components/ui/button"
import { COMPANY_PHONE } from "@/lib/constants"

export function HeroSection() {
  return (
    <section className="relative min-h-[90vh] flex items-center overflow-hidden">
      {/* Background image */}
      <div className="absolute inset-0 z-0">
        <Image
          src="https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=1920&q=80"
          alt="Professional movers carrying furniture"
          fill
          priority
          className="object-cover object-center"
          sizes="100vw"
        />
        {/* Dark gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-navy/90 via-navy/75 to-navy/40" />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="max-w-2xl">
          {/* Eyebrow */}
          <div className="flex items-center gap-2 mb-5">
            <div className="h-0.5 w-8 bg-amber-brand" />
            <span className="text-amber-brand text-sm font-semibold uppercase tracking-widest">
              Family Owned & Operated
            </span>
          </div>

          {/* Headline */}
          <h1 className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-extrabold text-white leading-[1.1] mb-6">
            Moving Made{" "}
            <span className="text-amber-brand">Simple,</span>
            <br />
            Stress-Free &{" "}
            <span className="text-amber-brand">Safe.</span>
          </h1>

          {/* Subheadline */}
          <p className="text-lg sm:text-xl text-slate-200 mb-8 leading-relaxed max-w-xl">
            Tamimi Moving handles your most valued possessions with the care they deserve. Local, long-distance, and commercial moves — done right.
          </p>

          {/* CTA buttons */}
          <div className="flex flex-col sm:flex-row gap-4 mb-12">
            <Button size="xl" asChild>
              <Link href="/pricing">
                Get Your Free Quote
                <ArrowRight size={20} />
              </Link>
            </Button>
            <Button variant="outline" size="xl" asChild>
              <a href={`tel:${COMPANY_PHONE.replace(/\D/g, "")}`}>
                <Phone size={20} />
                {COMPANY_PHONE}
              </a>
            </Button>
          </div>

          {/* Stats strip */}
          <div className="flex flex-wrap gap-6">
            {[
              { icon: Truck, label: "500+ Moves Completed" },
              { icon: Star, label: "5-Star Rated" },
              { icon: Shield, label: "Licensed & Insured" },
            ].map(({ icon: Icon, label }) => (
              <div key={label} className="flex items-center gap-2 text-slate-200">
                <div className="w-8 h-8 rounded-lg bg-amber-brand/20 border border-amber-brand/40 flex items-center justify-center">
                  <Icon size={16} className="text-amber-brand" />
                </div>
                <span className="text-sm font-medium">{label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom wave */}
      <div className="absolute bottom-0 left-0 right-0 z-10">
        <svg viewBox="0 0 1440 60" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M0 60L1440 60L1440 20C1200 60 720 0 0 40L0 60Z" fill="white" />
        </svg>
      </div>
    </section>
  )
}
