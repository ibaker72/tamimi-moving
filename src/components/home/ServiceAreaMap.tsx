"use client"

import * as React from "react"
import Image from "next/image"
import { MapPin, CheckCircle, XCircle } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { SectionHeader } from "@/components/shared/SectionHeader"

export function ServiceAreaMap() {
  const [zip, setZip] = React.useState("")
  const [result, setResult] = React.useState<{ covered: boolean; message: string } | null>(null)
  const [loading, setLoading] = React.useState(false)

  const checkZip = async () => {
    if (!zip || zip.length !== 5) return
    setLoading(true)
    try {
      const res = await fetch(`/api/zip-check?zip=${zip}`)
      const data = await res.json()
      setResult(data)
    } catch {
      setResult({ covered: false, message: "Unable to check. Please call us directly." })
    } finally {
      setLoading(false)
    }
  }

  return (
    <section className="py-20 lg:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Service Area"
          title="We Cover the Greater Houston Area"
          subtitle="Serving Houston and surrounding communities. Check if we cover your zip code."
        />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Map placeholder */}
          <div className="relative rounded-2xl overflow-hidden shadow-xl aspect-[4/3]">
            <Image
              src="https://images.unsplash.com/photo-1569950044272-e796d9e58435?w=800&q=80"
              alt="Houston Texas service area map"
              fill
              className="object-cover"
            />
            <div className="absolute inset-0 bg-navy/20" />
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="bg-white rounded-2xl shadow-2xl px-8 py-6 text-center">
                <MapPin size={32} className="text-amber-brand mx-auto mb-2" />
                <p className="font-bold text-navy text-lg">Greater Houston Area</p>
                <p className="text-slate-500 text-sm mt-1">100+ Mile Radius</p>
              </div>
            </div>
          </div>

          {/* Zip checker */}
          <div>
            <h3 className="text-2xl font-bold text-navy mb-3">Check Your ZIP Code</h3>
            <p className="text-slate-600 mb-6 leading-relaxed">
              Enter your ZIP code to confirm we service your area. We cover most of the Greater Houston metro and surrounding counties.
            </p>

            <div className="flex gap-3 mb-6">
              <Input
                type="text"
                placeholder="Enter ZIP code"
                value={zip}
                onChange={(e) => {
                  setZip(e.target.value.replace(/\D/g, "").slice(0, 5))
                  setResult(null)
                }}
                onKeyDown={(e) => e.key === "Enter" && checkZip()}
                className="max-w-[160px]"
                maxLength={5}
              />
              <Button onClick={checkZip} disabled={loading || zip.length !== 5}>
                {loading ? "Checking..." : "Check Coverage"}
              </Button>
            </div>

            {result && (
              <div className={`flex items-start gap-3 p-4 rounded-xl border ${
                result.covered
                  ? "bg-green-50 border-green-200 text-green-800"
                  : "bg-amber-50 border-amber-200 text-amber-800"
              }`}>
                {result.covered
                  ? <CheckCircle size={20} className="text-green-600 mt-0.5 shrink-0" />
                  : <XCircle size={20} className="text-amber-600 mt-0.5 shrink-0" />
                }
                <p className="text-sm font-medium">{result.message}</p>
              </div>
            )}

            <div className="mt-8 space-y-3">
              {["Houston Metro Area", "Katy & Sugar Land", "The Woodlands & Spring", "Pearland & League City", "Pasadena & Baytown"].map((area) => (
                <div key={area} className="flex items-center gap-2 text-slate-600 text-sm">
                  <CheckCircle size={16} className="text-amber-brand" />
                  {area}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
