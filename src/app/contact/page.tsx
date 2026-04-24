"use client"

import * as React from "react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { useRouter } from "next/navigation"
import { Phone, Mail, MapPin, Clock, Send, CheckCircle } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { contactSchema, type ContactFormData } from "@/lib/validations/contact.schema"
import { COMPANY_PHONE, COMPANY_EMAIL, COMPANY_ADDRESS, COMPANY_HOURS } from "@/lib/constants"

const contactInfo = [
  { icon: Phone, label: "Phone", value: COMPANY_PHONE, href: `tel:${COMPANY_PHONE.replace(/\D/g, "")}` },
  { icon: Mail, label: "Email", value: COMPANY_EMAIL, href: `mailto:${COMPANY_EMAIL}` },
  { icon: MapPin, label: "Address", value: COMPANY_ADDRESS, href: "#" },
  { icon: Clock, label: "Hours", value: COMPANY_HOURS, href: "#" },
]

export default function ContactPage() {
  const router = useRouter()
  const [submitted, setSubmitted] = React.useState(false)
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<ContactFormData>({
    resolver: zodResolver(contactSchema),
  })

  const onSubmit = async (data: ContactFormData) => {
    const res = await fetch("/api/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    })
    if (res.ok) {
      setSubmitted(true)
      setTimeout(() => router.push("/thank-you"), 1500)
    }
  }

  return (
    <>
      {/* Hero */}
      <section className="bg-navy py-20 lg:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-amber-brand text-sm font-semibold uppercase tracking-widest mb-3">Get in Touch</p>
          <h1 className="text-4xl md:text-5xl font-extrabold text-white mb-4">Contact Us</h1>
          <p className="text-slate-300 text-lg max-w-xl mx-auto">
            Have a question? Ready to book? Our team is available Monday–Saturday, 7am–7pm.
          </p>
        </div>
      </section>

      {/* Contact section */}
      <section className="py-20 lg:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Form */}
            <div>
              <h2 className="text-2xl font-bold text-navy mb-6">Send Us a Message</h2>

              {submitted ? (
                <div className="flex items-center gap-3 bg-green-50 border border-green-200 rounded-xl p-6">
                  <CheckCircle size={24} className="text-green-600" />
                  <div>
                    <p className="font-semibold text-green-800">Message sent!</p>
                    <p className="text-green-700 text-sm">Redirecting you to confirmation...</p>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <Label htmlFor="name">Full Name *</Label>
                      <Input id="name" placeholder="John Smith" className="mt-1" {...register("name")} />
                      {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name.message}</p>}
                    </div>
                    <div>
                      <Label htmlFor="phone">Phone Number</Label>
                      <Input id="phone" type="tel" placeholder="(555) 000-0000" className="mt-1" {...register("phone")} />
                      {errors.phone && <p className="text-red-500 text-xs mt-1">{errors.phone.message}</p>}
                    </div>
                  </div>

                  <div>
                    <Label htmlFor="email">Email Address *</Label>
                    <Input id="email" type="email" placeholder="john@email.com" className="mt-1" {...register("email")} />
                    {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email.message}</p>}
                  </div>

                  <div>
                    <Label htmlFor="message">Message *</Label>
                    <Textarea
                      id="message"
                      placeholder="Tell us about your move or ask us anything..."
                      className="mt-1 min-h-[140px]"
                      {...register("message")}
                    />
                    {errors.message && <p className="text-red-500 text-xs mt-1">{errors.message.message}</p>}
                  </div>

                  <Button type="submit" size="lg" className="w-full" disabled={isSubmitting}>
                    <Send size={18} />
                    {isSubmitting ? "Sending..." : "Send Message"}
                  </Button>
                </form>
              )}
            </div>

            {/* Info panel */}
            <div>
              <h2 className="text-2xl font-bold text-navy mb-6">Contact Information</h2>
              <div className="space-y-5 mb-8">
                {contactInfo.map((item) => (
                  <div key={item.label} className="flex items-start gap-4">
                    <div className="w-11 h-11 rounded-xl bg-amber-brand/10 border border-amber-brand/20 flex items-center justify-center shrink-0 mt-0.5">
                      <item.icon size={20} className="text-amber-brand" />
                    </div>
                    <div>
                      <p className="text-xs font-semibold text-slate-400 uppercase tracking-wide mb-0.5">{item.label}</p>
                      {item.href !== "#" ? (
                        <a href={item.href} className="text-navy font-medium hover:text-amber-brand transition-colors text-sm">
                          {item.value}
                        </a>
                      ) : (
                        <p className="text-navy font-medium text-sm">{item.value}</p>
                      )}
                    </div>
                  </div>
                ))}
              </div>

              {/* Map placeholder */}
              <div className="rounded-2xl overflow-hidden border border-slate-100 shadow-sm">
                <div className="aspect-[4/3] bg-gradient-to-br from-slate-100 to-slate-200 flex items-center justify-center">
                  <div className="text-center">
                    <MapPin size={40} className="text-amber-brand mx-auto mb-3" />
                    <p className="font-semibold text-navy">Houston, TX</p>
                    <p className="text-slate-500 text-sm mt-1">Map powered by Google Maps</p>
                    <p className="text-slate-400 text-xs mt-0.5">(API key required)</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
