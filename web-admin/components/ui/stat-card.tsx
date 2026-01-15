'use client'

import * as React from "react"
import { cn } from "@/lib/utils"
import { cva, type VariantProps } from "class-variance-authority"
import { TrendingUp, TrendingDown, Minus } from "lucide-react"

const statCardVariants = cva(
  "relative overflow-hidden rounded-xl border bg-card p-5 transition-all duration-300 hover:-translate-y-1 hover:shadow-hover cursor-pointer group",
  {
    variants: {
      accent: {
        primary: "border-t-[3px] border-t-primary",
        secondary: "border-t-[3px] border-t-secondary",
        success: "border-t-[3px] border-t-success",
        warning: "border-t-[3px] border-t-warning",
        destructive: "border-t-[3px] border-t-destructive",
        info: "border-t-[3px] border-t-info",
        default: "border-t-[3px] border-t-muted-foreground/30",
      },
    },
    defaultVariants: {
      accent: "primary",
    },
  }
)

interface StatCardProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof statCardVariants> {
  title: string
  value: string | number
  change?: number
  subtitle?: string
  icon?: React.ReactNode
}

const StatCard = React.forwardRef<HTMLDivElement, StatCardProps>(
  ({ className, accent, title, value, change, subtitle, icon, onClick, ...props }, ref) => {
    const getTrendIcon = () => {
      if (change === undefined) return null
      if (change > 0) return <TrendingUp className="h-3 w-3" />
      if (change < 0) return <TrendingDown className="h-3 w-3" />
      return <Minus className="h-3 w-3" />
    }

    const getTrendColor = () => {
      if (change === undefined) return ""
      if (change > 0) return "bg-success/10 text-success"
      if (change < 0) return "bg-destructive/10 text-destructive"
      return "bg-muted text-muted-foreground"
    }

    return (
      <div
        ref={ref}
        className={cn(statCardVariants({ accent, className }))}
        onClick={onClick}
        {...props}
      >
        {/* Header */}
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-sm font-medium text-muted-foreground">{title}</h3>
          {change !== undefined && (
            <span className={cn(
              "inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-semibold",
              getTrendColor()
            )}>
              {getTrendIcon()}
              {change > 0 ? '+' : ''}{change}%
            </span>
          )}
        </div>

        {/* Value */}
        <div className="flex items-end justify-between">
          <div>
            <div className="text-3xl font-bold tracking-tight text-foreground">
              {value}
            </div>
            {subtitle && (
              <p className="text-xs text-muted-foreground mt-1">{subtitle}</p>
            )}
          </div>
          {icon && (
            <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center text-primary">
              {icon}
            </div>
          )}
        </div>

        {/* Hover hint */}
        <div className="absolute bottom-3 right-4 text-xs text-primary opacity-0 group-hover:opacity-100 transition-opacity">
          点击查看详情
        </div>
      </div>
    )
  }
)
StatCard.displayName = "StatCard"

export { StatCard, statCardVariants }
