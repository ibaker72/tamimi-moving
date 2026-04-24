"use client"

import * as React from "react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { z } from "zod"
import { Truck, Gift, X } from "lucide-react"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

const schema = z.object({
  name: z.string().min(2, "Name required"),
  email: z.string().email("Valid email required"),
  phone: z.string().optional(),
})
type FormData = z.infer<typeof schema>

export function ExitIntentPopup() {
  const [open, setOpen] = React.useState(false)
  const [submitted, setSubmitted] = React.useState(false)

  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<FormData>({
    resolver: zodResolver(schema),
  })

  React.useEffect(() => {
    const shown = sessionStorage.getItem("exit_popup_shown")
    if (shown) return

    const handleMouseLeave = (e: MouseEvent) => {
      if (e.clientY <= 0) {
        setOpen(true)
        sessionStorage.setItem("exit_popup_shown", "1")
      }
    }
    document.addEventListener("mouseleave", handleMouseLeave)
    return () => document.removeEventListener("mouseleave", handleMouseLeave)
  }, [])

  const onSubmit = async (data: FormData) => {
    try {
      await fetch("/api/quote", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...data,
          source: "popup",
          move_type: "local",
          move_date: "",
          origin_zip: "00000",
          destination_zip: "00000",
          num_rooms: 1,
        }),
      })
    } catch {
      // non-blocking
    }
    setSubmitted(true)
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <div className="flex items-center gap-3 mb-2">
            <div className="w-12 h-12 rounded-xl bg-amber-brand flex items-center justify-center">
              <Gift size={24} className="text-navy" />
            </div>
            <div>
              <DialogTitle className="text-xl">
                Wait! Before You Go...
              </DialogTitle>
            </div>
          </div>
          <DialogDescription className="text-base text-slate-600">
            Get <span className="font-bold text-navy">10% off your first move</span> when you request a free quote today. No obligation, no spam.
          </DialogDescription>
        </DialogHeader>

        {submitted ? (
          <div className="text-center py-6">
            <div className="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-4">
              <Truck size={28} className="text-green-600" />
            </div>
            <h3 className="text-lg font-bold text-navy mb-2">You&apos;re all set!</h3>
            <p className="text-slate-600 text-sm">We&apos;ll be in touch within 24 hours with your personalized quote and 10% discount code.</p>
          </div>
        ) : (
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 mt-2">
            <div>
              <Label htmlFor="popup-name">Your Name</Label>
              <Input id="popup-name" placeholder="John Smith" className="mt-1" {...register("name")} />
              {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name.message}</p>}
            </div>
            <div>
              <Label htmlFor="popup-email">Email Address</Label>
              <Input id="popup-email" type="email" placeholder="john@email.com" className="mt-1" {...register("email")} />
              {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email.message}</p>}
            </div>
            <div>
              <Label htmlFor="popup-phone">Phone (Optional)</Label>
              <Input id="popup-phone" type="tel" placeholder="(555) 000-0000" className="mt-1" {...register("phone")} />
            </div>
            <Button type="submit" className="w-full" size="lg" disabled={isSubmitting}>
              {isSubmitting ? "Sending..." : "Claim My 10% Discount"}
            </Button>
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="w-full text-sm text-slate-400 hover:text-slate-600 transition-colors py-1"
            >
              No thanks, I&apos;ll pay full price
            </button>
          </form>
        )}
      </DialogContent>
    </Dialog>
  )
}
