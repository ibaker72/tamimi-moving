import { UseFormRegister, FieldErrors, UseFormWatch } from "react-hook-form"
import { MapPin, Truck, Building2 } from "lucide-react"
import { QuoteFormData } from "@/lib/validations/quote.schema"
import { cn } from "@/lib/utils"

interface Props {
  register: UseFormRegister<QuoteFormData>
  errors: FieldErrors<QuoteFormData>
  watch: UseFormWatch<QuoteFormData>
}

const moveTypes = [
  {
    value: "local" as const,
    label: "Local Move",
    description: "Same city or metro area",
    icon: MapPin,
  },
  {
    value: "long_distance" as const,
    label: "Long Distance",
    description: "Cross-state or 100+ miles",
    icon: Truck,
  },
  {
    value: "commercial" as const,
    label: "Commercial",
    description: "Office or business relocation",
    icon: Building2,
  },
]

export function Step1MoveType({ register, errors, watch }: Props) {
  const selected = watch("move_type")

  return (
    <div>
      <h2 className="text-2xl font-bold text-navy mb-2">What type of move is this?</h2>
      <p className="text-slate-500 mb-6">Select the option that best describes your move.</p>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {moveTypes.map((type) => (
          <label
            key={type.value}
            className={cn(
              "flex flex-col items-center text-center p-6 rounded-2xl border-2 cursor-pointer transition-all hover:border-amber-brand/50 hover:bg-amber-brand/5",
              selected === type.value
                ? "border-amber-brand bg-amber-brand/10 shadow-md"
                : "border-slate-200 bg-white"
            )}
          >
            <input
              type="radio"
              value={type.value}
              className="sr-only"
              {...register("move_type")}
            />
            <div className={cn(
              "w-14 h-14 rounded-2xl flex items-center justify-center mb-4 transition-colors",
              selected === type.value ? "bg-amber-brand/20" : "bg-slate-100"
            )}>
              <type.icon size={26} className={selected === type.value ? "text-amber-brand" : "text-slate-400"} />
            </div>
            <span className="font-bold text-navy text-base">{type.label}</span>
            <span className="text-slate-400 text-sm mt-1">{type.description}</span>
          </label>
        ))}
      </div>

      {errors.move_type && (
        <p className="text-red-500 text-sm mt-3">{errors.move_type.message}</p>
      )}
    </div>
  )
}
