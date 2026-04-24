"use client"

import * as React from "react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { useRouter } from "next/navigation"
import { ArrowLeft, ArrowRight, CheckCircle, Loader2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { QuoteProgress } from "./QuoteProgress"
import { Step1MoveType } from "./steps/Step1MoveType"
import { Step2DateLocation } from "./steps/Step2DateLocation"
import { Step3RoomsExtras } from "./steps/Step3RoomsExtras"
import { Step4Contact } from "./steps/Step4Contact"
import { quoteSchema, type QuoteFormData } from "@/lib/validations/quote.schema"

const STEP_LABELS = ["Move Type", "Date & Location", "Size & Extras", "Contact Info"]

const FIELDS_PER_STEP: (keyof QuoteFormData)[][] = [
  ["move_type"],
  ["move_date", "origin_zip", "destination_zip"],
  ["num_rooms"],
  ["name", "phone", "email"],
]

export function QuoteForm() {
  const router = useRouter()
  const [currentStep, setCurrentStep] = React.useState(1)
  const [isSubmitting, setIsSubmitting] = React.useState(false)
  const [error, setError] = React.useState<string | null>(null)

  const form = useForm<QuoteFormData>({
    resolver: zodResolver(quoteSchema),
    mode: "onChange",
    defaultValues: {
      extras: [],
      num_rooms: 0,
    },
  })

  const { handleSubmit, trigger, formState: { errors } } = form

  const handleNext = async () => {
    const fields = FIELDS_PER_STEP[currentStep - 1]
    const valid = await trigger(fields)
    if (valid) setCurrentStep((s) => Math.min(s + 1, 4))
  }

  const onSubmit = async (data: QuoteFormData) => {
    setIsSubmitting(true)
    setError(null)
    try {
      const res = await fetch("/api/quote", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      })
      if (!res.ok) throw new Error("Submission failed")
      router.push("/thank-you")
    } catch {
      setError("Something went wrong. Please try again or call us directly.")
      setIsSubmitting(false)
    }
  }

  return (
    <div className="bg-white rounded-2xl shadow-xl border border-slate-100 p-6 sm:p-10">
      <QuoteProgress
        currentStep={currentStep}
        totalSteps={4}
        labels={STEP_LABELS}
      />

      <form onSubmit={handleSubmit(onSubmit)}>
        <div className="min-h-[320px]">
          {currentStep === 1 && (
            <Step1MoveType
              register={form.register}
              errors={errors}
              watch={form.watch}
            />
          )}
          {currentStep === 2 && (
            <Step2DateLocation
              register={form.register}
              errors={errors}
            />
          )}
          {currentStep === 3 && (
            <Step3RoomsExtras
              register={form.register}
              errors={errors}
              setValue={form.setValue}
              watch={form.watch}
            />
          )}
          {currentStep === 4 && (
            <Step4Contact
              register={form.register}
              errors={errors}
            />
          )}
        </div>

        {error && (
          <div className="mt-4 p-4 bg-red-50 border border-red-200 rounded-xl text-red-700 text-sm">
            {error}
          </div>
        )}

        <div className="flex justify-between mt-8 pt-6 border-t border-slate-100">
          <Button
            type="button"
            variant="ghost"
            onClick={() => setCurrentStep((s) => Math.max(s - 1, 1))}
            disabled={currentStep === 1}
          >
            <ArrowLeft size={16} /> Back
          </Button>

          {currentStep < 4 ? (
            <Button type="button" onClick={handleNext}>
              Next Step <ArrowRight size={16} />
            </Button>
          ) : (
            <Button type="submit" size="lg" disabled={isSubmitting}>
              {isSubmitting ? (
                <>
                  <Loader2 size={18} className="animate-spin" />
                  Submitting...
                </>
              ) : (
                <>
                  <CheckCircle size={18} />
                  Get My Free Quote
                </>
              )}
            </Button>
          )}
        </div>
      </form>
    </div>
  )
}
