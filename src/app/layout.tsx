import type { Metadata } from "next"
import { Inter } from "next/font/google"
import "./globals.css"
import { Navbar } from "@/components/layout/Navbar"
import { Footer } from "@/components/layout/Footer"
import { StickyCtaBar } from "@/components/layout/StickyCtaBar"
import { ExitIntentPopup } from "@/components/layout/ExitIntentPopup"
import { AnalyticsScripts } from "@/components/shared/AnalyticsScripts"
import { LiveChatWidget } from "@/components/shared/LiveChatWidget"

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-inter",
  display: "swap",
})

export const metadata: Metadata = {
  title: {
    default: "Tamimi Moving | Professional Moving Company",
    template: "%s | Tamimi Moving",
  },
  description:
    "Tamimi Moving is a family-owned, licensed & insured moving company offering local, long-distance, packing, and commercial moving services. Get your free quote today.",
  keywords: ["moving company", "local movers", "long distance moving", "packing services", "Tamimi Moving"],
  authors: [{ name: "Tamimi Moving" }],
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://tamimimoving.com",
    siteName: "Tamimi Moving",
    title: "Tamimi Moving | Professional Moving Company",
    description:
      "Family-owned moving company. Licensed, insured, and dedicated to stress-free moves. Get your free quote today.",
    images: [
      {
        url: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=1200&q=80",
        width: 1200,
        height: 630,
        alt: "Tamimi Moving professionals at work",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Tamimi Moving | Professional Moving Company",
    description: "Family-owned, licensed & insured movers. Free quotes available.",
  },
  robots: {
    index: true,
    follow: true,
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="min-h-screen bg-white text-navy antialiased">
        <AnalyticsScripts />
        <LiveChatWidget />
        <Navbar />
        <main className="pt-16 lg:pt-20">{children}</main>
        <Footer />
        <StickyCtaBar />
        <ExitIntentPopup />
      </body>
    </html>
  )
}
