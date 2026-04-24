import { Sun, Sunset, Moon } from "lucide-react"
import { cn } from "@/lib/utils"

interface TimeSlotPickerProps {
  selected: string
  onChange: (slot: string) => void
}

const TIME_SLOTS = [
  { value: "morning", label: "Morning", time: "8:00 AM – 12:00 PM", icon: Sun, description: "Most popular time slot" },
  { value: "afternoon", label: "Afternoon", time: "12:00 PM – 4:00 PM", icon: Sunset, description: "Flexible midday window" },
  { value: "evening", label: "Evening", time: "4:00 PM – 7:00 PM", icon: Moon, description: "Great for busy schedules" },
]

export function TimeSlotPicker({ selected, onChange }: TimeSlotPickerProps) {
  return (
    <div className="space-y-3">
      {TIME_SLOTS.map((slot) => (
        <button
          key={slot.value}
          type="button"
          onClick={() => onChange(slot.value)}
          className={cn(
            "w-full flex items-center gap-4 p-4 rounded-xl border-2 text-left transition-all",
            selected === slot.value
              ? "border-amber-brand bg-amber-brand/10 shadow-md"
              : "border-slate-200 bg-white hover:border-amber-brand/50"
          )}
        >
          <div className={cn(
            "w-12 h-12 rounded-xl flex items-center justify-center shrink-0 transition-colors",
            selected === slot.value ? "bg-amber-brand/20" : "bg-slate-100"
          )}>
            <slot.icon size={22} className={selected === slot.value ? "text-amber-brand" : "text-slate-400"} />
          </div>
          <div className="flex-1">
            <p className="font-bold text-navy">{slot.label}</p>
            <p className="text-amber-brand text-sm font-semibold">{slot.time}</p>
          </div>
          <div className="text-xs text-slate-400 hidden sm:block">{slot.description}</div>
        </button>
      ))}
    </div>
  )
}
