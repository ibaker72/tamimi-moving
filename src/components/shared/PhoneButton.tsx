import { Phone } from "lucide-react"
import { Button } from "@/components/ui/button"
import { COMPANY_PHONE } from "@/lib/constants"
import { cn } from "@/lib/utils"

interface PhoneButtonProps {
  className?: string
  variant?: "default" | "outline" | "ghost" | "secondary"
  size?: "default" | "sm" | "lg" | "xl"
}

export function PhoneButton({ className, variant = "outline", size = "default" }: PhoneButtonProps) {
  return (
    <Button variant={variant} size={size} className={cn(className)} asChild>
      <a href={`tel:${COMPANY_PHONE.replace(/\D/g, "")}`}>
        <Phone size={18} />
        {COMPANY_PHONE}
      </a>
    </Button>
  )
}
