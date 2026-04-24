import { z } from "zod"

export const quoteSchema = z.object({
  move_type: z.enum(["local", "long_distance", "commercial"]),
  move_date: z.string().min(1, "Please select a move date"),
  origin_zip: z.string().regex(/^\d{5}$/, "Enter a valid 5-digit ZIP code"),
  destination_zip: z.string().regex(/^\d{5}$/, "Enter a valid 5-digit ZIP code"),
  num_rooms: z.number().int().min(1, "Please select number of rooms").max(10),
  extras: z.array(z.string()).optional(),
  name: z.string().min(2, "Name must be at least 2 characters"),
  phone: z.string().min(10, "Enter a valid phone number"),
  email: z.string().email("Enter a valid email address"),
  notes: z.string().optional(),
})

export type QuoteFormData = z.infer<typeof quoteSchema>
