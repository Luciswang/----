'use client'

import * as React from 'react'
import { cn } from '@/lib/utils'

interface DimensionItem {
  name: string
  score: number
  maxScore: number
  weight: string
  trend?: 'up' | 'down' | 'stable'
}

interface ScoreDimensionProps {
  dimensions: DimensionItem[]
  className?: string
}

export function ScoreDimension({ dimensions, className }: ScoreDimensionProps) {
  const getBarColor = (score: number, maxScore: number) => {
    const percentage = score / maxScore
    if (percentage >= 0.8) return 'bg-success'
    if (percentage >= 0.6) return 'bg-secondary'
    if (percentage >= 0.4) return 'bg-primary'
    if (percentage >= 0.2) return 'bg-warning'
    return 'bg-destructive'
  }

  const getTrendIcon = (trend?: string) => {
    if (trend === 'up') return <span className="text-success">↑</span>
    if (trend === 'down') return <span className="text-destructive">↓</span>
    return <span className="text-muted-foreground">-</span>
  }

  return (
    <div className={cn("space-y-4", className)}>
      {dimensions.map((dim, index) => {
        const percentage = (dim.score / dim.maxScore) * 100
        return (
          <div key={index} className="space-y-2">
            <div className="flex items-center justify-between text-sm">
              <div className="flex items-center gap-2">
                <span className="font-medium text-foreground">{dim.name}</span>
                <span className="text-xs text-muted-foreground">权重 {dim.weight}</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="font-semibold text-foreground">{dim.score}</span>
                <span className="text-muted-foreground">/ {dim.maxScore}</span>
                {getTrendIcon(dim.trend)}
              </div>
            </div>
            <div className="relative h-2.5 bg-muted rounded-full overflow-hidden">
              <div 
                className={cn(
                  "absolute left-0 top-0 h-full rounded-full transition-all duration-500",
                  getBarColor(dim.score, dim.maxScore)
                )}
                style={{ width: `${percentage}%` }}
              />
            </div>
          </div>
        )
      })}
    </div>
  )
}
