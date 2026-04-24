import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { Heart, Shield, Award, Star, Users, CheckCircle, ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about Tamimi Moving — a family-owned moving company built on trust, care, and a commitment to excellence. Licensed, insured, and dedicated to you.",
}

const teamMembers = [
  { name: "Ahmed Tamimi", role: "Founder & CEO", initial: "AT", bio: "With over 10 years in the moving industry, Ahmed founded Tamimi Moving on the principle that every customer deserves white-glove service." },
  { name: "Sarah Tamimi", role: "Operations Manager", initial: "ST", bio: "Sarah ensures every move is perfectly coordinated from scheduling to final delivery, keeping customers informed every step of the way." },
  { name: "Omar Hassan", role: "Lead Moving Specialist", initial: "OH", bio: "Omar leads our field crew with 8 years of experience handling everything from delicate antiques to full office relocations." },
  { name: "Layla Nasser", role: "Customer Success", initial: "LN", bio: "Layla is your dedicated point of contact, available 7 days a week to answer questions and ensure your move exceeds expectations." },
]

const values = [
  { icon: Heart, title: "Care", description: "We treat your belongings as if they were our own. Every item is packed, loaded, and transported with the highest level of care." },
  { icon: Shield, title: "Trust", description: "Fully licensed, insured, and transparent. No hidden fees, no surprises. Just honest, reliable service you can count on." },
  { icon: Award, title: "Excellence", description: "We hold ourselves to a higher standard. From the first phone call to the last box unpacked, we strive for perfection." },
]

export default function AboutPage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-navy py-20 lg:py-28 relative overflow-hidden">
        <div className="absolute inset-0 opacity-5">
          <div className="absolute top-0 left-0 w-96 h-96 rounded-full bg-amber-brand blur-3xl" />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-amber-brand text-sm font-semibold uppercase tracking-widest mb-3">Our Story</p>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-white mb-5">
            Moving People Forward,<br />One Home at a Time
          </h1>
          <p className="text-slate-300 text-lg max-w-2xl mx-auto">
            Born from a family that understood the stress of moving, Tamimi Moving was built to be the company we always wished existed.
          </p>
        </div>
      </section>

      {/* Our Story */}
      <section className="py-20 lg:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <p className="text-amber-brand text-sm font-semibold uppercase tracking-widest mb-3">How We Started</p>
              <h2 className="text-3xl md:text-4xl font-bold text-navy mb-6">A Family Business Built on Family Values</h2>
              <div className="space-y-4 text-slate-600 leading-relaxed">
                <p>
                  Tamimi Moving was founded in Houston, Texas by Ahmed Tamimi after experiencing firsthand how stressful and impersonal the moving process can be. After years working in the industry, he saw an opportunity to build something different — a company that genuinely cared.
                </p>
                <p>
                  What started as a small operation with one truck has grown into a trusted local moving company, but our values have never changed: treat every customer like family, handle every item with respect, and deliver a move that exceeds expectations every time.
                </p>
                <p>
                  Today, Tamimi Moving serves hundreds of families and businesses across the Greater Houston area. We&apos;re proud of our 5-star reputation and even prouder of the relationships we&apos;ve built with our community.
                </p>
              </div>

              <div className="grid grid-cols-3 gap-6 mt-8">
                {[
                  { value: "500+", label: "Moves Completed" },
                  { value: "5★", label: "Average Rating" },
                  { value: "6+", label: "Years in Business" },
                ].map((stat) => (
                  <div key={stat.label} className="text-center">
                    <p className="text-3xl font-extrabold text-amber-brand">{stat.value}</p>
                    <p className="text-slate-500 text-xs mt-1">{stat.label}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="relative rounded-2xl overflow-hidden shadow-xl aspect-square">
              <Image
                src="https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=800&q=80"
                alt="Tamimi Moving team"
                fill
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 lg:py-28 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <p className="text-amber-brand text-sm font-semibold uppercase tracking-widest mb-3">Our Values</p>
            <h2 className="text-3xl md:text-4xl font-bold text-navy">What We Stand For</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {values.map((value) => (
              <Card key={value.title} className="text-center hover:shadow-lg transition-shadow">
                <CardContent className="p-8">
                  <div className="w-16 h-16 rounded-2xl bg-amber-brand/10 border border-amber-brand/20 flex items-center justify-center mx-auto mb-5">
                    <value.icon size={28} className="text-amber-brand" />
                  </div>
                  <h3 className="text-xl font-bold text-navy mb-3">{value.title}</h3>
                  <p className="text-slate-600 text-sm leading-relaxed">{value.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-20 lg:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <p className="text-amber-brand text-sm font-semibold uppercase tracking-widest mb-3">The Team</p>
            <h2 className="text-3xl md:text-4xl font-bold text-navy">Meet the People Behind Your Move</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {teamMembers.map((member) => (
              <Card key={member.name} className="text-center hover:shadow-lg transition-shadow">
                <CardContent className="p-6">
                  <div className="w-20 h-20 rounded-full bg-navy flex items-center justify-center mx-auto mb-4">
                    <span className="text-2xl font-extrabold text-amber-brand">{member.initial}</span>
                  </div>
                  <h3 className="font-bold text-navy text-base mb-1">{member.name}</h3>
                  <Badge variant="amber" className="mb-3">{member.role}</Badge>
                  <p className="text-slate-500 text-xs leading-relaxed">{member.bio}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Credentials */}
      <section className="py-16 bg-slate-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-2xl font-bold text-navy mb-8">Licensed, Insured & Accredited</h2>
          <div className="flex flex-wrap justify-center gap-6">
            {[
              { icon: Shield, label: "TX DOT Licensed", value: "License #TX-MOV-2024-XXXXX" },
              { icon: Award, label: "BBB Accredited", value: "A+ Rating" },
              { icon: Star, label: "Google Reviews", value: "5.0 ★ (87 reviews)" },
              { icon: Users, label: "Fully Insured", value: "$1M Liability Coverage" },
            ].map((cred) => (
              <div key={cred.label} className="flex items-center gap-3 bg-white rounded-xl border border-slate-100 shadow-sm px-5 py-4">
                <div className="w-10 h-10 rounded-lg bg-amber-brand/10 flex items-center justify-center">
                  <cred.icon size={20} className="text-amber-brand" />
                </div>
                <div className="text-left">
                  <p className="font-semibold text-navy text-sm">{cred.label}</p>
                  <p className="text-slate-400 text-xs">{cred.value}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-navy py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-extrabold text-white mb-4">Ready to Move with Us?</h2>
          <p className="text-slate-300 text-lg mb-8">Join 500+ happy customers who trusted Tamimi Moving with their most important move.</p>
          <Button size="lg" asChild>
            <Link href="/pricing">Get Free Quote <ArrowRight size={18} /></Link>
          </Button>
        </div>
      </section>
    </>
  )
}
