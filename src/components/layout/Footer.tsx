import Link from "next/link"
import { Truck, Phone, Mail, MapPin, Share2, Camera, MessageCircle } from "lucide-react"
import { COMPANY_NAME, COMPANY_PHONE, COMPANY_EMAIL, COMPANY_ADDRESS, COMPANY_HOURS, COMPANY_LICENSE } from "@/lib/constants"

const serviceLinks = [
  { label: "Local Moving", href: "/services#local" },
  { label: "Long Distance", href: "/services#long-distance" },
  { label: "Packing Services", href: "/services#packing" },
  { label: "Commercial Moving", href: "/services#commercial" },
  { label: "Storage Solutions", href: "/services#storage" },
]

const companyLinks = [
  { label: "About Us", href: "/about" },
  { label: "Blog & Resources", href: "/blog" },
  { label: "Pricing", href: "/pricing" },
  { label: "Contact", href: "/contact" },
  { label: "Book a Move", href: "/book" },
]

export function Footer() {
  return (
    <footer className="bg-navy-dark text-slate-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          {/* Brand */}
          <div className="lg:col-span-1">
            <Link href="/" className="flex items-center gap-2.5 mb-4">
              <div className="w-9 h-9 rounded-lg bg-amber-brand flex items-center justify-center">
                <Truck size={20} className="text-navy" />
              </div>
              <span className="text-white font-bold text-lg">{COMPANY_NAME}</span>
            </Link>
            <p className="text-sm text-slate-400 mb-4 leading-relaxed">
              A family-owned moving company dedicated to making your move as stress-free as possible. Licensed, insured, and committed to excellence.
            </p>
            <div className="flex gap-3">
              {[Share2, Camera, MessageCircle].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="w-9 h-9 rounded-lg bg-white/10 flex items-center justify-center hover:bg-amber-brand hover:text-navy transition-colors"
                >
                  <Icon size={16} />
                </a>
              ))}
            </div>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-white font-semibold mb-4">Services</h3>
            <ul className="space-y-2.5">
              {serviceLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-slate-400 hover:text-amber-brand transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h3 className="text-white font-semibold mb-4">Company</h3>
            <ul className="space-y-2.5">
              {companyLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-slate-400 hover:text-amber-brand transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-white font-semibold mb-4">Contact</h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-2.5 text-sm text-slate-400">
                <Phone size={15} className="mt-0.5 text-amber-brand shrink-0" />
                <a href={`tel:${COMPANY_PHONE.replace(/\D/g, "")}`} className="hover:text-white transition-colors">
                  {COMPANY_PHONE}
                </a>
              </li>
              <li className="flex items-start gap-2.5 text-sm text-slate-400">
                <Mail size={15} className="mt-0.5 text-amber-brand shrink-0" />
                <a href={`mailto:${COMPANY_EMAIL}`} className="hover:text-white transition-colors">
                  {COMPANY_EMAIL}
                </a>
              </li>
              <li className="flex items-start gap-2.5 text-sm text-slate-400">
                <MapPin size={15} className="mt-0.5 text-amber-brand shrink-0" />
                <span>{COMPANY_ADDRESS}</span>
              </li>
              <li className="text-sm text-slate-400 pt-1">
                <span className="text-white font-medium">Hours: </span>
                {COMPANY_HOURS}
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-white/10 pt-8 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs text-slate-500">
          <p>© {new Date().getFullYear()} {COMPANY_NAME}. All rights reserved.</p>
          <p>License: {COMPANY_LICENSE} | Fully Licensed & Insured</p>
        </div>
      </div>
    </footer>
  )
}
