"use client"

import Link from "next/link"
import { Phone, ArrowRight } from "lucide-react"
import { COMPANY_PHONE } from "@/lib/constants"

export function StickyCtaBar() {
  return (
    <div className="lg:hidden fixed bottom-0 left-0 right-0 z-40 flex h-14 shadow-2xl">
      {/* Call button */}
      <a
        href={`tel:${COMPANY_PHONE.replace(/\D/g, "")}`}
        className="flex-1 flex items-center justify-center gap-2 bg-navy text-white font-semibold text-sm hover:bg-navy-light transition-colors"
      >
        <Phone size={16} />
        Call Now
      </a>
      <div className="w-px bg-white/20" />
      {/* Quote button */}
      <Link
        href="/pricing"
        className="flex-1 flex items-center justify-center gap-2 bg-amber-brand text-navy font-semibold text-sm hover:bg-amber-light transition-colors"
      >
        Get a Quote
        <ArrowRight size={16} />
      </Link>
    </div>
  )
}
