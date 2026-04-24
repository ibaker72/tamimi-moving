import { cn } from "@/lib/utils"

interface SectionHeaderProps {
  eyebrow?: string
  title: string
  subtitle?: string
  centered?: boolean
  light?: boolean
  className?: string
}

export function SectionHeader({
  eyebrow,
  title,
  subtitle,
  centered = true,
  light = false,
  className,
}: SectionHeaderProps) {
  return (
    <div className={cn(centered && "text-center", "mb-12", className)}>
      {eyebrow && (
        <p className={cn(
          "text-sm font-semibold uppercase tracking-widest mb-3",
          light ? "text-amber-brand" : "text-amber-brand"
        )}>
          {eyebrow}
        </p>
      )}
      <h2 className={cn(
        "text-3xl md:text-4xl font-bold leading-tight",
        light ? "text-white" : "text-navy"
      )}>
        {title}
      </h2>
      {subtitle && (
        <p className={cn(
          "mt-4 text-lg max-w-2xl",
          centered && "mx-auto",
          light ? "text-slate-300" : "text-slate-600"
        )}>
          {subtitle}
        </p>
      )}
    </div>
  )
}
