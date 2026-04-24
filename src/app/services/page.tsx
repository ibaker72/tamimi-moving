import type { Metadata } from "next"
import Link from "next/link"
import { MapPin, Truck, Package, Building2, Archive, CheckCircle, ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { SectionHeader } from "@/components/shared/SectionHeader"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { SERVICES, FAQ_ITEMS } from "@/lib/constants"

export const metadata: Metadata = {
  title: "Moving Services",
  description:
    "Full-service moving solutions: local moves, long-distance, professional packing, commercial relocation, and secure storage. Licensed & insured.",
}

const iconMap = { MapPin, Truck, Package, Building2, Archive }

export default function ServicesPage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-navy py-20 lg:py-28 relative overflow-hidden">
        <div className="absolute inset-0 opacity-5">
          <div className="absolute bottom-0 right-0 w-96 h-96 rounded-full bg-amber-brand blur-3xl" />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-amber-brand text-sm font-semibold uppercase tracking-widest mb-3">What We Do</p>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-white mb-5">
            Full-Service Moving Solutions
          </h1>
          <p className="text-slate-300 text-lg max-w-2xl mx-auto mb-8">
            From your first box to the last piece of furniture in place, Tamimi Moving handles every aspect of your relocation with care and professionalism.
          </p>
          <Button size="lg" asChild>
            <Link href="/pricing">Get Free Quote <ArrowRight size={18} /></Link>
          </Button>
        </div>
      </section>

      {/* Services detail */}
      {SERVICES.map((service, index) => {
        const Icon = iconMap[service.icon as keyof typeof iconMap]
        const isEven = index % 2 === 0
        return (
          <section
            key={service.id}
            id={service.id}
            className={`py-20 lg:py-24 ${isEven ? "bg-white" : "bg-slate-50"}`}
          >
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className={`grid grid-cols-1 lg:grid-cols-2 gap-12 items-center ${!isEven ? "lg:flex-row-reverse" : ""}`}>
                <div className={!isEven ? "lg:order-2" : ""}>
                  <div className="w-14 h-14 rounded-2xl bg-amber-brand/10 border border-amber-brand/20 flex items-center justify-center mb-5">
                    <Icon size={28} className="text-amber-brand" />
                  </div>
                  <h2 className="text-3xl md:text-4xl font-bold text-navy mb-4">{service.title}</h2>
                  <p className="text-slate-600 text-lg leading-relaxed mb-6">{service.description}</p>
                  <ul className="space-y-3 mb-8">
                    {service.features.map((feature) => (
                      <li key={feature} className="flex items-center gap-3 text-slate-700">
                        <CheckCircle size={18} className="text-amber-brand shrink-0" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                  <Button asChild>
                    <Link href="/pricing">Get a Quote for {service.title}</Link>
                  </Button>
                </div>

                <div className={`${!isEven ? "lg:order-1" : ""}`}>
                  <Card className="overflow-hidden">
                    <div className="aspect-[4/3] bg-gradient-to-br from-navy to-navy-light flex items-center justify-center">
                      <div className="text-center">
                        <Icon size={64} className="text-amber-brand mx-auto mb-4 opacity-80" />
                        <p className="text-white font-semibold text-lg">{service.title}</p>
                        <p className="text-slate-300 text-sm mt-1">Professional & Reliable</p>
                      </div>
                    </div>
                  </Card>
                </div>
              </div>
            </div>
          </section>
        )
      })}

      {/* Pricing CTA */}
      <section className="bg-amber-brand py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-extrabold text-navy mb-4">Transparent Pricing, No Surprises</h2>
          <p className="text-navy/70 text-lg mb-8">
            We believe in honest, upfront pricing. Get your detailed estimate today.
          </p>
          <Button variant="secondary" size="lg" asChild>
            <Link href="/pricing">View Pricing & Get Quote</Link>
          </Button>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20 lg:py-28 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="FAQ"
            title="Frequently Asked Questions"
            subtitle="Got questions? We've got answers. If you don't see yours here, give us a call."
          />
          <Accordion type="single" collapsible className="space-y-2">
            {FAQ_ITEMS.map((item, i) => (
              <AccordionItem key={i} value={`item-${i}`} className="border border-slate-100 rounded-xl px-4">
                <AccordionTrigger className="text-left">{item.question}</AccordionTrigger>
                <AccordionContent>{item.answer}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>
    </>
  )
}
