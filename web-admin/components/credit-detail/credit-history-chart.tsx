'use client'

import * as React from 'react'
import { cn } from '@/lib/utils'

interface HistoryPoint {
  date: string
  score: number
  event?: string
}

interface CreditHistoryChartProps {
  data: HistoryPoint[]
  height?: number
  className?: string
}

export function CreditHistoryChart({ data, height = 200, className }: CreditHistoryChartProps) {
  const [hoveredIndex, setHoveredIndex] = React.useState<number | null>(null)
  
  const maxScore = Math.max(...data.map(d => d.score), 950)
  const minScore = Math.min(...data.map(d => d.score), 350)
  const range = maxScore - minScore || 100
  
  const padding = { top: 20, right: 20, bottom: 40, left: 50 }
  const chartWidth = 100 // percentage
  const chartHeight = height - padding.top - padding.bottom

  const getY = (score: number) => {
    return padding.top + chartHeight - ((score - minScore) / range) * chartHeight
  }

  const points = data.map((d, i) => ({
    x: padding.left + (i / (data.length - 1)) * (100 - padding.left - padding.right),
    y: getY(d.score),
    ...d
  }))

  const linePath = points.map((p, i) => 
    `${i === 0 ? 'M' : 'L'} ${p.x}% ${p.y}`
  ).join(' ')

  const areaPath = `${linePath} L ${points[points.length - 1].x}% ${height - padding.bottom} L ${padding.left}% ${height - padding.bottom} Z`

  return (
    <div className={cn("relative w-full", className)} style={{ height }}>
      <svg width="100%" height="100%" className="overflow-visible">
        {/* 网格线 */}
        {[0, 0.25, 0.5, 0.75, 1].map((ratio, i) => {
          const y = padding.top + chartHeight * (1 - ratio)
          const score = Math.round(minScore + range * ratio)
          return (
            <g key={i}>
              <line
                x1={`${padding.left}%`}
                y1={y}
                x2="95%"
                y2={y}
                stroke="hsl(220, 13%, 91%)"
                strokeDasharray="4 4"
              />
              <text
                x={`${padding.left - 5}%`}
                y={y}
                textAnchor="end"
                alignmentBaseline="middle"
                className="text-xs fill-muted-foreground"
              >
                {score}
              </text>
            </g>
          )
        })}

        {/* 渐变定义 */}
        <defs>
          <linearGradient id="areaGradient" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="hsl(214, 100%, 55%)" stopOpacity="0.3" />
            <stop offset="100%" stopColor="hsl(214, 100%, 55%)" stopOpacity="0.02" />
          </linearGradient>
        </defs>

        {/* 面积 */}
        <path
          d={areaPath}
          fill="url(#areaGradient)"
          className="transition-all duration-300"
        />

        {/* 折线 */}
        <path
          d={linePath}
          fill="none"
          stroke="hsl(214, 100%, 55%)"
          strokeWidth={2.5}
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {/* 数据点 */}
        {points.map((p, i) => (
          <g key={i}>
            <circle
              cx={`${p.x}%`}
              cy={p.y}
              r={hoveredIndex === i ? 6 : 4}
              fill="white"
              stroke="hsl(214, 100%, 55%)"
              strokeWidth={2}
              className="cursor-pointer transition-all duration-200"
              onMouseEnter={() => setHoveredIndex(i)}
              onMouseLeave={() => setHoveredIndex(null)}
            />
            {/* X轴标签 */}
            <text
              x={`${p.x}%`}
              y={height - 10}
              textAnchor="middle"
              className="text-xs fill-muted-foreground"
            >
              {p.date}
            </text>
          </g>
        ))}
      </svg>

      {/* 悬浮提示 */}
      {hoveredIndex !== null && (
        <div 
          className="absolute z-10 bg-foreground text-background px-3 py-2 rounded-lg text-sm shadow-lg pointer-events-none"
          style={{
            left: `${points[hoveredIndex].x}%`,
            top: points[hoveredIndex].y - 50,
            transform: 'translateX(-50%)'
          }}
        >
          <div className="font-semibold">{points[hoveredIndex].score} 分</div>
          {points[hoveredIndex].event && (
            <div className="text-xs opacity-80">{points[hoveredIndex].event}</div>
          )}
        </div>
      )}
    </div>
  )
}
