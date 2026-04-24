"use client"

import * as React from "react"
import { Quote } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { StarRating } from "@/components/shared/StarRating"
import { SectionHeader } from "@/components/shared/SectionHeader"
import { TESTIMONIALS } from "@/lib/constants"

export function TestimonialsSection() {
  const [activeIndex, setActiveIndex] = React.useState(0)

  React.useEffect(() => {
    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % TESTIMONIALS.length)
    }, 5000)
    return () => clearInterval(interval)
  }, [])

  return (
    <section className="py-20 lg:py-28 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="What Our Customers Say"
          title="Real Reviews from Real Customers"
          subtitle="Don't just take our word for it. Here's what families and businesses say about their Tamimi Moving experience."
        />

        {/* Desktop: 3-column grid */}
        <div className="hidden md:grid grid-cols-3 gap-6">
          {TESTIMONIALS.map((t, i) => (
            <Card key={i} className="hover:shadow-lg transition-shadow duration-300">
              <CardContent className="p-6">
                <Quote size={32} className="text-amber-brand/30 mb-4" />
                <StarRating rating={t.rating} className="mb-4" />
                <p className="text-slate-600 text-sm leading-relaxed mb-6 italic">&ldquo;{t.text}&rdquo;</p>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-navy flex items-center justify-center text-white font-bold text-sm">
                    {t.name.split(" ").map(n => n[0]).join("").slice(0, 2)}
                  </div>
                  <div>
                    <p className="font-semibold text-navy text-sm">{t.name}</p>
                    <p className="text-slate-400 text-xs">{t.location}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Mobile: single card carousel */}
        <div className="md:hidden">
          <Card className="shadow-lg">
            <CardContent className="p-6">
              <Quote size={32} className="text-amber-brand/30 mb-4" />
              <StarRating rating={TESTIMONIALS[activeIndex].rating} className="mb-4" />
              <p className="text-slate-600 text-sm leading-relaxed mb-6 italic">
                &ldquo;{TESTIMONIALS[activeIndex].text}&rdquo;
              </p>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-navy flex items-center justify-center text-white font-bold text-sm">
                  {TESTIMONIALS[activeIndex].name.split(" ").map(n => n[0]).join("").slice(0, 2)}
                </div>
                <div>
                  <p className="font-semibold text-navy text-sm">{TESTIMONIALS[activeIndex].name}</p>
                  <p className="text-slate-400 text-xs">{TESTIMONIALS[activeIndex].location}</p>
                </div>
              </div>
            </CardContent>
          </Card>
          {/* Dots */}
          <div className="flex justify-center gap-2 mt-4">
            {TESTIMONIALS.map((_, i) => (
              <button
                key={i}
                onClick={() => setActiveIndex(i)}
                className={`w-2 h-2 rounded-full transition-colors ${
                  i === activeIndex ? "bg-amber-brand" : "bg-slate-300"
                }`}
              />
            ))}
          </div>
        </div>

        {/* Google rating banner */}
        <div className="mt-12 text-center">
          <div className="inline-flex items-center gap-3 bg-white rounded-2xl border border-slate-100 shadow-sm px-6 py-4">
            <StarRating rating={5} size={20} />
            <div className="text-left">
              <p className="font-bold text-navy text-sm">5.0 out of 5.0</p>
              <p className="text-slate-400 text-xs">Based on 87 Google Reviews</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
