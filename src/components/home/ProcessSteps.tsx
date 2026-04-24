import Link from "next/link"
import { Button } from "@/components/ui/button"
import { SectionHeader } from "@/components/shared/SectionHeader"
import { HOW_IT_WORKS } from "@/lib/constants"

export function ProcessSteps() {
  return (
    <section className="py-20 lg:py-28 bg-navy relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-0 left-1/4 w-96 h-96 rounded-full bg-amber-brand blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 rounded-full bg-amber-brand blur-3xl" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Our Process"
          title="How It Works"
          subtitle="We've streamlined the moving process so you can focus on what matters — settling into your new space."
          light
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {HOW_IT_WORKS.map((item, index) => (
            <div key={item.step} className="relative">
              {/* Connector line */}
              {index < HOW_IT_WORKS.length - 1 && (
                <div className="hidden lg:block absolute top-8 left-[60%] right-0 h-0.5 bg-white/10 z-0" />
              )}

              <div className="relative z-10 flex flex-col items-center text-center lg:items-start lg:text-left">
                <div className="w-16 h-16 rounded-2xl bg-amber-brand flex items-center justify-center mb-5 shadow-lg">
                  <span className="text-2xl font-extrabold text-navy">{item.step}</span>
                </div>
                <h3 className="text-white font-bold text-lg mb-3">{item.title}</h3>
                <p className="text-slate-300 text-sm leading-relaxed">{item.description}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center">
          <Button size="lg" asChild>
            <Link href="/pricing">Start My Free Quote</Link>
          </Button>
        </div>
      </div>
    </section>
  )
}
