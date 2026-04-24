import type { Metadata } from "next"
import { CheckCircle } from "lucide-react"
import { QuoteForm } from "@/components/quote/QuoteForm"

export const metadata: Metadata = {
  title: "Pricing & Free Quote",
  description:
    "Get a free, no-obligation moving estimate from Tamimi Moving. Transparent pricing with no hidden fees. Local moves from $99/hr.",
}

const pricingTiers = [
  {
    name: "Local Move",
    from: "$99/hr",
    description: "Same city or metro area",
    features: ["2 movers minimum", "Fully equipped truck", "Furniture blankets included", "No fuel surcharges"],
    note: "2-hour minimum",
    highlight: false,
  },
  {
    name: "Long Distance",
    from: "From $1,200",
    description: "100+ miles or cross-state",
    features: ["Weight-based pricing", "GPS-tracked transport", "Guaranteed delivery window", "Full valuation available"],
    note: "Free in-home estimate",
    highlight: true,
  },
  {
    name: "Commercial",
    from: "Custom Quote",
    description: "Office & business moves",
    features: ["Dedicated project manager", "After-hours scheduling", "IT equipment handling", "Certificate of insurance"],
    note: "Contact for pricing",
    highlight: false,
  },
]

export default function PricingPage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-navy py-16 lg:py-20 relative overflow-hidden">
        <div className="absolute inset-0 opacity-5">
          <div className="absolute bottom-0 left-0 w-96 h-96 rounded-full bg-amber-brand blur-3xl" />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-amber-brand text-sm font-semibold uppercase tracking-widest mb-3">Transparent Pricing</p>
          <h1 className="text-4xl md:text-5xl font-extrabold text-white mb-4">
            Get Your Free Moving Estimate
          </h1>
          <p className="text-slate-300 text-lg max-w-xl mx-auto">
            No hidden fees, no surprises. Fill out the form below and we&apos;ll have your detailed quote ready within 24 hours.
          </p>
        </div>
      </section>

      {/* Pricing tiers */}
      <section className="py-16 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-4">
            {pricingTiers.map((tier) => (
              <div
                key={tier.name}
                className={`rounded-2xl border p-6 ${
                  tier.highlight
                    ? "bg-navy border-amber-brand shadow-xl ring-2 ring-amber-brand relative"
                    : "bg-white border-slate-100 shadow-sm"
                }`}
              >
                {tier.highlight && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                    <span className="bg-amber-brand text-navy text-xs font-bold px-4 py-1 rounded-full">
                      Most Popular
                    </span>
                  </div>
                )}
                <h3 className={`text-lg font-bold mb-1 ${tier.highlight ? "text-white" : "text-navy"}`}>
                  {tier.name}
                </h3>
                <p className={`text-sm mb-3 ${tier.highlight ? "text-slate-400" : "text-slate-500"}`}>
                  {tier.description}
                </p>
                <p className={`text-3xl font-extrabold mb-5 ${tier.highlight ? "text-amber-brand" : "text-navy"}`}>
                  {tier.from}
                </p>
                <ul className="space-y-2.5 mb-5">
                  {tier.features.map((f) => (
                    <li key={f} className="flex items-center gap-2">
                      <CheckCircle size={15} className={tier.highlight ? "text-amber-brand" : "text-amber-brand"} />
                      <span className={`text-sm ${tier.highlight ? "text-slate-300" : "text-slate-600"}`}>{f}</span>
                    </li>
                  ))}
                </ul>
                <p className={`text-xs ${tier.highlight ? "text-slate-400" : "text-slate-400"}`}>
                  {tier.note}
                </p>
              </div>
            ))}
          </div>
          <p className="text-center text-slate-400 text-sm">
            All prices are estimates. Exact quotes depend on distance, access, and inventory.
          </p>
        </div>
      </section>

      {/* Quote form */}
      <section className="py-16 lg:py-20 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <h2 className="text-3xl font-extrabold text-navy mb-3">Get Your Personalized Quote</h2>
            <p className="text-slate-500">Takes less than 2 minutes. We&apos;ll respond within 24 hours.</p>
          </div>
          <QuoteForm />
        </div>
      </section>
    </>
  )
}
