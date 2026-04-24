"use client"

import * as React from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { Menu, X, Truck, Phone } from "lucide-react"
import { Button } from "@/components/ui/button"
import { COMPANY_NAME, COMPANY_PHONE } from "@/lib/constants"
import { cn } from "@/lib/utils"

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/services", label: "Services" },
  { href: "/pricing", label: "Pricing" },
  { href: "/about", label: "About" },
  { href: "/blog", label: "Blog" },
  { href: "/contact", label: "Contact" },
]

export function Navbar() {
  const [isOpen, setIsOpen] = React.useState(false)
  const [scrolled, setScrolled] = React.useState(false)
  const pathname = usePathname()

  React.useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener("scroll", handleScroll, { passive: true })
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  React.useEffect(() => {
    setIsOpen(false)
  }, [pathname])

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
        scrolled
          ? "bg-navy/95 backdrop-blur-md shadow-lg"
          : "bg-navy"
      )}
    >
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2.5 group">
            <div className="w-9 h-9 rounded-lg bg-amber-brand flex items-center justify-center group-hover:scale-105 transition-transform">
              <Truck size={20} className="text-navy" />
            </div>
            <span className="text-white font-bold text-lg leading-tight">
              {COMPANY_NAME}
            </span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "px-4 py-2 rounded-lg text-sm font-medium transition-colors",
                  pathname === link.href
                    ? "text-amber-brand bg-white/10"
                    : "text-slate-300 hover:text-white hover:bg-white/10"
                )}
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* Desktop CTA */}
          <div className="hidden lg:flex items-center gap-3">
            <a
              href={`tel:${COMPANY_PHONE.replace(/\D/g, "")}`}
              className="flex items-center gap-1.5 text-slate-300 hover:text-amber-brand text-sm font-medium transition-colors"
            >
              <Phone size={15} />
              {COMPANY_PHONE}
            </a>
            <Button size="sm" asChild>
              <Link href="/pricing">Get Free Quote</Link>
            </Button>
          </div>

          {/* Mobile hamburger */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="lg:hidden p-2 rounded-lg text-white hover:bg-white/10 transition-colors"
            aria-label="Toggle menu"
          >
            {isOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>

        {/* Mobile menu */}
        {isOpen && (
          <div className="lg:hidden border-t border-white/10 py-4 space-y-1">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "block px-4 py-3 rounded-lg text-sm font-medium transition-colors",
                  pathname === link.href
                    ? "text-amber-brand bg-white/10"
                    : "text-slate-300 hover:text-white hover:bg-white/10"
                )}
              >
                {link.label}
              </Link>
            ))}
            <div className="pt-3 space-y-2 px-4">
              <a
                href={`tel:${COMPANY_PHONE.replace(/\D/g, "")}`}
                className="flex items-center gap-2 text-slate-300 text-sm font-medium py-2"
              >
                <Phone size={15} />
                {COMPANY_PHONE}
              </a>
              <Button className="w-full" asChild>
                <Link href="/pricing">Get Free Quote</Link>
              </Button>
            </div>
          </div>
        )}
      </nav>
    </header>
  )
}
