"use client"

import * as React from "react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { useRouter } from "next/navigation"
import { Calendar, Clock, CheckCircle, Loader2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { TimeSlotPicker } from "@/components/booking/TimeSlotPicker"
import { bookingSchema, type BookingFormData } from "@/lib/validations/booking.schema"
import { format, addDays, isSunday } from "date-fns"

// Hardcoded "taken" dates for demo realism
const TAKEN_DATES = [
  format(addDays(new Date(), 3), "yyyy-MM-dd"),
  format(addDays(new Date(), 7), "yyyy-MM-dd"),
  format(addDays(new Date(), 12), "yyyy-MM-dd"),
]

function generateCalendarDays() {
  const days = []
  const today = new Date()
  for (let i = 0; i < 35; i++) {
    const date = addDays(today, i)
    const dateStr = format(date, "yyyy-MM-dd")
    days.push({
      date,
      dateStr,
      dayNum: format(date, "d"),
      dayName: format(date, "EEE"),
      monthYear: format(date, "MMM yyyy"),
      isSunday: isSunday(date),
      isTaken: TAKEN_DATES.includes(dateStr),
      isToday: i === 0,
    })
  }
  return days
}

export default function BookPage() {
  const router = useRouter()
  const [selectedDate, setSelectedDate] = React.useState<string>("")
  const [selectedSlot, setSelectedSlot] = React.useState<string>("")
  const [isSubmitting, setIsSubmitting] = React.useState(false)

  const { register, handleSubmit, setValue, formState: { errors } } = useForm<BookingFormData>({
    resolver: zodResolver(bookingSchema),
  })

  const calendarDays = React.useMemo(() => generateCalendarDays(), [])

  const handleDateSelect = (dateStr: string) => {
    setSelectedDate(dateStr)
    setValue("booking_date", dateStr)
  }

  const handleSlotSelect = (slot: string) => {
    setSelectedSlot(slot)
    setValue("time_slot", slot as "morning" | "afternoon" | "evening")
  }

  const onSubmit = async (data: BookingFormData) => {
    setIsSubmitting(true)
    try {
      const res = await fetch("/api/booking", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      })
      if (!res.ok) throw new Error()
      router.push("/thank-you")
    } catch {
      setIsSubmitting(false)
    }
  }

  const weeks: (typeof calendarDays)[] = []
  for (let i = 0; i < calendarDays.length; i += 7) {
    weeks.push(calendarDays.slice(i, i + 7))
  }

  return (
    <>
      {/* Hero */}
      <section className="bg-navy py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-amber-brand text-sm font-semibold uppercase tracking-widest mb-3">Schedule Your Move</p>
          <h1 className="text-4xl md:text-5xl font-extrabold text-white mb-4">Book Your Moving Date</h1>
          <p className="text-slate-300 text-lg max-w-xl mx-auto">
            Select your preferred date and time slot. We&apos;ll confirm your booking within 2 hours.
          </p>
        </div>
      </section>

      <section className="py-16 lg:py-20 bg-slate-50">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <form onSubmit={handleSubmit(onSubmit)}>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
              {/* Calendar */}
              <div>
                <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6 mb-6">
                  <div className="flex items-center gap-2 mb-5">
                    <Calendar size={20} className="text-amber-brand" />
                    <h2 className="font-bold text-navy text-lg">Select a Date</h2>
                  </div>

                  <div className="grid grid-cols-7 gap-1 mb-2">
                    {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((d) => (
                      <div key={d} className="text-center text-xs font-semibold text-slate-400 py-1">{d}</div>
                    ))}
                  </div>

                  <div className="space-y-1">
                    {weeks.map((week, wi) => (
                      <div key={wi} className="grid grid-cols-7 gap-1">
                        {week.map((day) => (
                          <button
                            key={day.dateStr}
                            type="button"
                            disabled={day.isSunday || day.isTaken}
                            onClick={() => handleDateSelect(day.dateStr)}
                            className={
                              day.isSunday
                                ? "p-2 rounded-lg text-center text-xs text-slate-300 cursor-not-allowed"
                                : day.isTaken
                                ? "p-2 rounded-lg text-center text-xs text-slate-300 cursor-not-allowed bg-red-50 line-through"
                                : selectedDate === day.dateStr
                                ? "p-2 rounded-lg text-center text-xs font-bold bg-amber-brand text-navy shadow-sm"
                                : "p-2 rounded-lg text-center text-xs font-medium text-navy hover:bg-amber-brand/10 hover:text-amber-brand transition-colors cursor-pointer"
                            }
                          >
                            <span className="block text-xs opacity-60">{day.dayName}</span>
                            <span className="block font-bold">{day.dayNum}</span>
                          </button>
                        ))}
                      </div>
                    ))}
                  </div>

                  <div className="flex items-center gap-4 mt-4 text-xs text-slate-400">
                    <span className="flex items-center gap-1.5">
                      <span className="w-3 h-3 rounded bg-amber-brand inline-block" /> Selected
                    </span>
                    <span className="flex items-center gap-1.5">
                      <span className="w-3 h-3 rounded bg-red-100 inline-block" /> Unavailable
                    </span>
                    <span className="flex items-center gap-1.5">
                      <span className="w-3 h-3 rounded bg-slate-200 inline-block" /> No Sunday
                    </span>
                  </div>
                </div>

                {errors.booking_date && (
                  <p className="text-red-500 text-sm mb-4">{errors.booking_date.message}</p>
                )}
                <input type="hidden" {...register("booking_date")} />

                {/* Time slot */}
                <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6">
                  <div className="flex items-center gap-2 mb-4">
                    <Clock size={20} className="text-amber-brand" />
                    <h2 className="font-bold text-navy text-lg">Select a Time Slot</h2>
                  </div>
                  <TimeSlotPicker selected={selectedSlot} onChange={handleSlotSelect} />
                  {errors.time_slot && (
                    <p className="text-red-500 text-sm mt-3">{errors.time_slot.message}</p>
                  )}
                  <input type="hidden" {...register("time_slot")} />
                </div>
              </div>

              {/* Contact details */}
              <div>
                <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6 mb-6">
                  <h2 className="font-bold text-navy text-lg mb-5">Your Contact Details</h2>

                  {selectedDate && selectedSlot && (
                    <div className="bg-amber-brand/10 border border-amber-brand/20 rounded-xl p-4 mb-5">
                      <div className="flex items-center gap-2 mb-1">
                        <CheckCircle size={16} className="text-amber-brand" />
                        <p className="font-semibold text-navy text-sm">Your Selection</p>
                      </div>
                      <p className="text-slate-600 text-sm">
                        {format(new Date(selectedDate + "T12:00:00"), "EEEE, MMMM d, yyyy")}
                      </p>
                      <p className="text-slate-600 text-sm capitalize">{selectedSlot} window</p>
                    </div>
                  )}

                  <div className="space-y-4">
                    <div>
                      <Label htmlFor="name">Full Name *</Label>
                      <Input id="name" placeholder="John Smith" className="mt-1" {...register("name")} />
                      {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name.message}</p>}
                    </div>
                    <div>
                      <Label htmlFor="phone">Phone Number *</Label>
                      <Input id="phone" type="tel" placeholder="(555) 867-5309" className="mt-1" {...register("phone")} />
                      {errors.phone && <p className="text-red-500 text-xs mt-1">{errors.phone.message}</p>}
                    </div>
                    <div>
                      <Label htmlFor="email">Email Address *</Label>
                      <Input id="email" type="email" placeholder="john@email.com" className="mt-1" {...register("email")} />
                      {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email.message}</p>}
                    </div>
                    <div>
                      <Label htmlFor="notes">Additional Notes</Label>
                      <Textarea
                        id="notes"
                        placeholder="Anything we should know about your move?"
                        className="mt-1"
                        {...register("notes")}
                      />
                    </div>
                  </div>
                </div>

                <Button
                  type="submit"
                  size="lg"
                  className="w-full"
                  disabled={isSubmitting || !selectedDate || !selectedSlot}
                >
                  {isSubmitting ? (
                    <><Loader2 size={18} className="animate-spin" /> Booking...</>
                  ) : (
                    <><CheckCircle size={18} /> Confirm My Booking</>
                  )}
                </Button>
                <p className="text-slate-400 text-xs text-center mt-3">
                  No payment required. We&apos;ll confirm within 2 hours.
                </p>
              </div>
            </div>
          </form>
        </div>
      </section>
    </>
  )
}
