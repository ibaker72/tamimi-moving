import { Check } from "lucide-react"
import { cn } from "@/lib/utils"

interface QuoteProgressProps {
  currentStep: number
  totalSteps: number
  labels: string[]
}

export function QuoteProgress({ currentStep, totalSteps, labels }: QuoteProgressProps) {
  return (
    <div className="flex items-center justify-between w-full mb-8">
      {Array.from({ length: totalSteps }).map((_, i) => {
        const step = i + 1
        const isCompleted = step < currentStep
        const isActive = step === currentStep

        return (
          <div key={step} className="flex items-center flex-1">
            <div className="flex flex-col items-center">
              <div className={cn(
                "w-10 h-10 rounded-full flex items-center justify-center border-2 font-bold text-sm transition-all",
                isCompleted
                  ? "bg-green-500 border-green-500 text-white"
                  : isActive
                  ? "bg-amber-brand border-amber-brand text-navy"
                  : "bg-white border-slate-200 text-slate-400"
              )}>
                {isCompleted ? <Check size={18} /> : step}
              </div>
              <p className={cn(
                "text-xs mt-1.5 font-medium hidden sm:block text-center max-w-[80px]",
                isActive ? "text-navy" : isCompleted ? "text-green-600" : "text-slate-400"
              )}>
                {labels[i]}
              </p>
            </div>

            {i < totalSteps - 1 && (
              <div className={cn(
                "flex-1 h-0.5 mx-2 transition-colors",
                isCompleted ? "bg-green-500" : "bg-slate-200"
              )} />
            )}
          </div>
        )
      })}
    </div>
  )
}
