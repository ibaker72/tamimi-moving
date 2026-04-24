import { z } from "zod"

export const bookingSchema = z.object({
  booking_date: z.string().min(1, "Please select a date"),
  time_slot: z.enum(["morning", "afternoon", "evening"]),
  name: z.string().min(2, "Name must be at least 2 characters"),
  phone: z.string().min(10, "Enter a valid phone number"),
  email: z.string().email("Enter a valid email address"),
  notes: z.string().optional(),
})

export type BookingFormData = z.infer<typeof bookingSchema>
