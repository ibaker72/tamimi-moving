import Link from "next/link"
import { MapPin, Truck, Package, Building2, Archive, ArrowRight } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { SectionHeader } from "@/components/shared/SectionHeader"
import { SERVICES } from "@/lib/constants"

const iconMap = {
  MapPin,
  Truck,
  Package,
  Building2,
  Archive,
}

export function ServicesOverview() {
  return (
    <section className="py-20 lg:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="What We Offer"
          title="Complete Moving Solutions"
          subtitle="From studio apartments to full office relocations, we have the expertise and equipment to handle any move with care."
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
          {SERVICES.map((service) => {
            const Icon = iconMap[service.icon as keyof typeof iconMap]
            return (
              <Card
                key={service.id}
                className="group hover:shadow-xl hover:border-amber-brand/30 transition-all duration-300 cursor-pointer"
              >
                <CardContent className="p-6 flex flex-col items-start">
                  <div className="w-12 h-12 rounded-xl bg-navy/5 group-hover:bg-amber-brand/10 border border-navy/10 group-hover:border-amber-brand/30 flex items-center justify-center mb-4 transition-colors">
                    <Icon size={22} className="text-navy group-hover:text-amber-brand transition-colors" />
                  </div>
                  <h3 className="font-bold text-navy text-base mb-2">{service.title}</h3>
                  <p className="text-slate-500 text-sm leading-relaxed mb-4 flex-1">{service.description}</p>
                  <Link
                    href={service.href}
                    className="flex items-center gap-1.5 text-sm font-semibold text-amber-brand hover:gap-2.5 transition-all"
                  >
                    Learn More <ArrowRight size={15} />
                  </Link>
                </CardContent>
              </Card>
            )
          })}
        </div>
      </div>
    </section>
  )
}
