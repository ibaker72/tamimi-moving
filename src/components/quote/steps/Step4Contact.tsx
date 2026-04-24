import { UseFormRegister, FieldErrors } from "react-hook-form"
import { User, Phone, Mail, MessageSquare } from "lucide-react"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { QuoteFormData } from "@/lib/validations/quote.schema"

interface Props {
  register: UseFormRegister<QuoteFormData>
  errors: FieldErrors<QuoteFormData>
}

export function Step4Contact({ register, errors }: Props) {
  return (
    <div>
      <h2 className="text-2xl font-bold text-navy mb-2">Almost done! How can we reach you?</h2>
      <p className="text-slate-500 mb-6">We&apos;ll send your free estimate within 24 hours. No spam, ever.</p>

      <div className="space-y-5">
        <div>
          <Label htmlFor="name" className="flex items-center gap-2 mb-1.5">
            <User size={15} />
            Full Name *
          </Label>
          <Input id="name" placeholder="John Smith" {...register("name")} />
          {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name.message}</p>}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <div>
            <Label htmlFor="phone" className="flex items-center gap-2 mb-1.5">
              <Phone size={15} />
              Phone Number *
            </Label>
            <Input id="phone" type="tel" placeholder="(555) 867-5309" {...register("phone")} />
            {errors.phone && <p className="text-red-500 text-xs mt-1">{errors.phone.message}</p>}
          </div>

          <div>
            <Label htmlFor="email" className="flex items-center gap-2 mb-1.5">
              <Mail size={15} />
              Email Address *
            </Label>
            <Input id="email" type="email" placeholder="john@email.com" {...register("email")} />
            {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email.message}</p>}
          </div>
        </div>

        <div>
          <Label htmlFor="notes" className="flex items-center gap-2 mb-1.5">
            <MessageSquare size={15} />
            Additional Notes (Optional)
          </Label>
          <Textarea
            id="notes"
            placeholder="Anything else we should know? Elevator access, parking restrictions, specialty items..."
            className="min-h-[100px]"
            {...register("notes")}
          />
        </div>

        <div className="bg-amber-brand/5 border border-amber-brand/20 rounded-xl p-4 text-sm text-slate-600">
          <p><strong className="text-navy">🔒 Your information is secure.</strong> We&apos;ll only use your contact details to send your estimate and follow up about your move. No spam, no selling your data.</p>
        </div>
      </div>
    </div>
  )
}
