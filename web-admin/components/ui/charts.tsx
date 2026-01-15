'use client'

import * as React from 'react'
import { cn } from '@/lib/utils'

interface ChartBarProps {
  data: { label: string; value: number; color?: string }[]
  height?: number
  showLabels?: boolean
  animated?: boolean
}

export function ChartBar({ data, height = 200, showLabels = true, animated = true }: ChartBarProps) {
  const maxValue = Math.max(...data.map(d => d.value))
  
  return (
    <div className="w-full">
      <div className="flex items-end justify-between gap-3" style={{ height }}>
        {data.map((item, index) => {
          const barHeight = (item.value / maxValue) * 100
          return (
            <div key={index} className="flex-1 flex flex-col items-center justify-end h-full">
              <div 
                className={cn(
                  "w-full max-w-12 rounded-t-md transition-all duration-700 ease-out",
                  "bg-gradient-to-t from-primary to-primary/70"
                )}
                style={{ 
                  height: `${barHeight}%`,
                  minHeight: barHeight > 0 ? '4px' : '0',
                  transitionDelay: animated ? `${index * 50}ms` : '0ms'
                }}
              />
            </div>
          )
        })}
      </div>
      {showLabels && (
        <div className="flex justify-between gap-3 mt-2">
          {data.map((item, index) => (
            <div key={index} className="flex-1 text-center">
              <span className="text-xs text-muted-foreground whitespace-nowrap">
                {item.label}
              </span>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

interface ChartDonutProps {
  data: { label: string; value: number; color: string }[]
  size?: number
  thickness?: number
}

export function ChartDonut({ data, size = 160, thickness = 24 }: ChartDonutProps) {
  const total = data.reduce((sum, item) => sum + item.value, 0)
  const radius = (size - thickness) / 2
  const circumference = 2 * Math.PI * radius
  
  let currentOffset = 0
  
  return (
    <div className="relative" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="-rotate-90">
        {data.map((item, index) => {
          const percentage = item.value / total
          const dashLength = circumference * percentage
          const offset = currentOffset
          currentOffset += dashLength
          
          return (
            <circle
              key={index}
              cx={size / 2}
              cy={size / 2}
              r={radius}
              fill="none"
              stroke={item.color}
              strokeWidth={thickness}
              strokeDasharray={`${dashLength} ${circumference - dashLength}`}
              strokeDashoffset={-offset}
              className="transition-all duration-500"
            />
          )
        })}
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="text-2xl font-bold text-foreground">{total}</span>
        <span className="text-xs text-muted-foreground">总计</span>
      </div>
    </div>
  )
}

interface ChartLegendProps {
  data: { label: string; value: number; color: string; percentage?: number }[]
}

export function ChartLegend({ data }: ChartLegendProps) {
  const total = data.reduce((sum, item) => sum + item.value, 0)
  
  return (
    <div className="space-y-2">
      {data.map((item, index) => (
        <div key={index} className="flex items-center gap-3">
          <div 
            className="w-3 h-3 rounded-sm flex-shrink-0" 
            style={{ backgroundColor: item.color }}
          />
          <span className="text-sm text-muted-foreground flex-1">{item.label}</span>
          <span className="text-sm font-medium text-foreground">
            {item.percentage !== undefined 
              ? `${item.percentage}%` 
              : `${Math.round((item.value / total) * 100)}%`
            }
          </span>
          <span className="text-sm text-muted-foreground w-12 text-right">{item.value}</span>
        </div>
      ))}
    </div>
  )
}
