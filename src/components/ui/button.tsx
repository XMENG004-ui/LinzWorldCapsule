import * as React from "react"
import { cn } from "@/lib/utils"

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "tertiary" | "ghost";
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "primary", ...props }, ref) => {
    return (
      <button
        ref={ref}
        className={cn(
          "inline-flex items-center justify-center whitespace-nowrap rounded-sm text-sm font-medium transition-all focus-visible:outline-none disabled:pointer-events-none disabled:opacity-50",
          "h-10 px-4 py-2",
          variant === "primary" &&
            "bg-primary text-[#003f43] hover:shadow-[0_0_8px_#8ff5ff] hover:brightness-110",
          variant === "secondary" &&
            "bg-surface-high/20 backdrop-blur-[10px] border-ghost text-primary hover:bg-surface-high/40",
          variant === "tertiary" &&
            "text-secondary font-display text-[11px] uppercase tracking-[0.1em] hover:text-secondary/80",
          variant === "ghost" &&
            "hover:bg-surface-high/50 text-text-max",
          className
        )}
        {...props}
      />
    )
  }
)
Button.displayName = "Button"

export { Button }
