import { UseFormRegister, FieldErrors } from "react-hook-form"
import { Calendar, MapPin } from "lucide-react"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { QuoteFormData } from "@/lib/validations/quote.schema"

interface Props {
  register: UseFormRegister<QuoteFormData>
  errors: FieldErrors<QuoteFormData>
}

export function Step2DateLocation({ register, errors }: Props) {
  const today = new Date().toISOString().split("T")[0]

  return (
    <div>
      <h2 className="text-2xl font-bold text-navy mb-2">When & where are you moving?</h2>
      <p className="text-slate-500 mb-6">Help us understand the details of your move.</p>

      <div className="space-y-5">
        <div>
          <Label htmlFor="move_date" className="flex items-center gap-2 mb-1.5">
            <Calendar size={15} />
            Preferred Move Date *
          </Label>
          <Input
            id="move_date"
            type="date"
            min={today}
            {...register("move_date")}
          />
          {errors.move_date && (
            <p className="text-red-500 text-xs mt-1">{errors.move_date.message}</p>
          )}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <div>
            <Label htmlFor="origin_zip" className="flex items-center gap-2 mb-1.5">
              <MapPin size={15} />
              Origin ZIP Code *
            </Label>
            <Input
              id="origin_zip"
              placeholder="77001"
              maxLength={5}
              {...register("origin_zip")}
            />
            {errors.origin_zip && (
              <p className="text-red-500 text-xs mt-1">{errors.origin_zip.message}</p>
            )}
            <p className="text-slate-400 text-xs mt-1">Where you&apos;re moving from</p>
          </div>

          <div>
            <Label htmlFor="destination_zip" className="flex items-center gap-2 mb-1.5">
              <MapPin size={15} />
              Destination ZIP Code *
            </Label>
            <Input
              id="destination_zip"
              placeholder="77401"
              maxLength={5}
              {...register("destination_zip")}
            />
            {errors.destination_zip && (
              <p className="text-red-500 text-xs mt-1">{errors.destination_zip.message}</p>
            )}
            <p className="text-slate-400 text-xs mt-1">Where you&apos;re moving to</p>
          </div>
        </div>
      </div>
    </div>
  )
}
