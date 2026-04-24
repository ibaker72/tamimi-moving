import type { Metadata } from "next"
import Link from "next/link"
import { CheckCircle, Phone, Mail, Clock, ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { COMPANY_PHONE, COMPANY_EMAIL } from "@/lib/constants"

export const metadata: Metadata = {
  title: "Thank You — Request Received",
  description: "Your request has been received. Our team will be in touch within 24 hours.",
}

const nextSteps = [
  {
    icon: Phone,
    title: "We'll Call You",
    description: "A Tamimi Moving specialist will call you within 24 hours to discuss your move in detail.",
  },
  {
    icon: Mail,
    title: "Email Confirmation",
    description: "You'll receive a detailed email confirmation with your estimated quote and next steps.",
  },
  {
    icon: Clock,
    title: "Free Estimate",
    description: "We'll send you a transparent, itemized estimate — no hidden fees, no obligation.",
  },
]

export default function ThankYouPage() {
  return (
    <section className="min-h-screen bg-slate-50 flex items-center py-20">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {/* Success icon */}
        <div className="w-24 h-24 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-8 shadow-lg">
          <CheckCircle size={48} className="text-green-600" />
        </div>

        <h1 className="text-4xl md:text-5xl font-extrabold text-navy mb-4">
          You&apos;re All Set!
        </h1>
        <p className="text-slate-600 text-lg mb-12 max-w-xl mx-auto leading-relaxed">
          Thank you for reaching out to Tamimi Moving. We&apos;ve received your request and our team is already on it.
        </p>

        {/* Next steps */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          {nextSteps.map((step, i) => (
            <div key={i} className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6 text-left">
              <div className="w-12 h-12 rounded-xl bg-amber-brand/10 border border-amber-brand/20 flex items-center justify-center mb-4">
                <step.icon size={22} className="text-amber-brand" />
              </div>
              <h3 className="font-bold text-navy mb-2">{step.title}</h3>
              <p className="text-slate-500 text-sm leading-relaxed">{step.description}</p>
            </div>
          ))}
        </div>

        {/* Contact info */}
        <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6 mb-8">
          <p className="text-slate-600 text-sm mb-4">Can&apos;t wait? Reach us directly:</p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <a
              href={`tel:${COMPANY_PHONE.replace(/\D/g, "")}`}
              className="flex items-center justify-center gap-2 text-navy font-semibold hover:text-amber-brand transition-colors"
            >
              <Phone size={18} />
              {COMPANY_PHONE}
            </a>
            <span className="hidden sm:block text-slate-300">|</span>
            <a
              href={`mailto:${COMPANY_EMAIL}`}
              className="flex items-center justify-center gap-2 text-navy font-semibold hover:text-amber-brand transition-colors"
            >
              <Mail size={18} />
              {COMPANY_EMAIL}
            </a>
          </div>
        </div>

        <Button variant="secondary" size="lg" asChild>
          <Link href="/">
            Back to Homepage <ArrowRight size={18} />
          </Link>
        </Button>
      </div>
    </section>
  )
}
