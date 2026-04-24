import { UseFormRegister, FieldErrors, UseFormSetValue, UseFormWatch } from "react-hook-form"
import { Home, Check } from "lucide-react"
import { QuoteFormData } from "@/lib/validations/quote.schema"
import { cn } from "@/lib/utils"

interface Props {
  register: UseFormRegister<QuoteFormData>
  errors: FieldErrors<QuoteFormData>
  setValue: UseFormSetValue<QuoteFormData>
  watch: UseFormWatch<QuoteFormData>
}

const EXTRAS = [
  { value: "full_packing", label: "Full Packing Service", description: "We pack everything for you" },
  { value: "piano", label: "Piano Moving", description: "Specialty equipment required" },
  { value: "gym_equipment", label: "Gym Equipment", description: "Treadmills, weights, etc." },
  { value: "fragile_items", label: "Fragile Items", description: "Artwork, antiques, glass" },
  { value: "storage", label: "Storage", description: "Temporary storage needed" },
  { value: "unpacking", label: "Unpacking Service", description: "We unpack at your new home" },
]

export function Step3RoomsExtras({ register, errors, setValue, watch }: Props) {
  const numRooms = watch("num_rooms")
  const extras: string[] = watch("extras") ?? []

  const toggleExtra = (value: string) => {
    const current: string[] = extras ?? []
    if (current.includes(value)) {
      setValue("extras", current.filter(e => e !== value))
    } else {
      setValue("extras", [...current, value])
    }
  }

  return (
    <div>
      <h2 className="text-2xl font-bold text-navy mb-2">How big is your move?</h2>
      <p className="text-slate-500 mb-6">Tell us about the size and any extras.</p>

      {/* Room count */}
      <div className="mb-8">
        <p className="text-sm font-semibold text-navy mb-3 flex items-center gap-2">
          <Home size={15} />
          Number of Rooms / Bedrooms *
        </p>
        <div className="flex gap-3 flex-wrap">
          {[1, 2, 3, 4, 5].map((n) => (
            <button
              key={n}
              type="button"
              onClick={() => setValue("num_rooms", n)}
              className={cn(
                "w-14 h-14 rounded-xl border-2 font-bold text-base transition-all",
                numRooms === n
                  ? "border-amber-brand bg-amber-brand text-navy shadow-md"
                  : "border-slate-200 bg-white text-slate-500 hover:border-amber-brand/50"
              )}
            >
              {n === 5 ? "5+" : n}
            </button>
          ))}
        </div>
        {errors.num_rooms && (
          <p className="text-red-500 text-xs mt-2">{errors.num_rooms.message}</p>
        )}
        <input type="hidden" {...register("num_rooms", { valueAsNumber: true })} />
      </div>

      {/* Extras */}
      <div>
        <p className="text-sm font-semibold text-navy mb-3">Add-On Services (Optional)</p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {EXTRAS.map((extra) => {
            const isSelected = extras.includes(extra.value)
            return (
              <button
                key={extra.value}
                type="button"
                onClick={() => toggleExtra(extra.value)}
                className={cn(
                  "flex items-start gap-3 p-4 rounded-xl border-2 text-left transition-all",
                  isSelected
                    ? "border-amber-brand bg-amber-brand/10"
                    : "border-slate-200 bg-white hover:border-amber-brand/50"
                )}
              >
                <div className={cn(
                  "w-5 h-5 rounded border-2 flex items-center justify-center shrink-0 mt-0.5 transition-colors",
                  isSelected ? "bg-amber-brand border-amber-brand" : "border-slate-300"
                )}>
                  {isSelected && <Check size={12} className="text-navy" />}
                </div>
                <div>
                  <p className="font-semibold text-navy text-sm">{extra.label}</p>
                  <p className="text-slate-400 text-xs">{extra.description}</p>
                </div>
              </button>
            )
          })}
        </div>
      </div>
    </div>
  )
}
