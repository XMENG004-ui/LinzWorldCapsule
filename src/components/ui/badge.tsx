import * as React from "react"
import { cn } from "@/lib/utils"

export interface BadgeProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: "default" | "warning" | "success" | "danger";
}

function Badge({ className, variant = "default", ...props }: BadgeProps) {
  return (
    <div
      className={cn(
        "inline-flex items-center rounded-sm border-ghost px-2.5 py-0.5 font-display text-[11px] uppercase tracking-[0.1em] font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2",
        variant === "default" && "bg-surface-high/70 text-text-max",
        variant === "warning" && "bg-secondary/20 text-secondary",
        variant === "success" && "bg-tertiary/20 text-tertiary",
        variant === "danger" && "bg-red-500/20 text-red-400",
        className
      )}
      {...props}
    />
  )
}

export { Badge }
