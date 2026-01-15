'use client'

import * as React from 'react'
import { cn } from '@/lib/utils'

interface CreditScoreGaugeProps {
  score: number
  maxScore?: number
  level: string
  levelColor?: string
  size?: number
  strokeWidth?: number
  className?: string
}

export function CreditScoreGauge({
  score,
  maxScore = 950,
  level,
  levelColor,
  size = 200,
  strokeWidth = 12,
  className
}: CreditScoreGaugeProps) {
  const radius = (size - strokeWidth) / 2
  const circumference = radius * Math.PI * 1.5 // 270度弧
  const percentage = Math.min(score / maxScore, 1)
  const strokeDashoffset = circumference * (1 - percentage)

  const getScoreColor = () => {
    if (score >= 800) return 'hsl(142, 71%, 45%)' // 优秀 - 绿色
    if (score >= 700) return 'hsl(180, 70%, 42%)' // 良好 - 青色
    if (score >= 600) return 'hsl(214, 100%, 55%)' // 一般 - 蓝色
    if (score >= 500) return 'hsl(38, 92%, 50%)' // 关注 - 橙色
    return 'hsl(0, 84%, 60%)' // 预警 - 红色
  }

  const scoreColor = levelColor || getScoreColor()

  return (
    <div className={cn("relative inline-flex items-center justify-center", className)}>
      <svg
        width={size}
        height={size * 0.75}
        viewBox={`0 0 ${size} ${size * 0.85}`}
        className="transform -rotate-0"
      >
        {/* 背景弧 */}
        <path
          d={`M ${strokeWidth / 2} ${size / 2} 
             A ${radius} ${radius} 0 1 1 ${size - strokeWidth / 2} ${size / 2}`}
          fill="none"
          stroke="hsl(220, 14%, 96%)"
          strokeWidth={strokeWidth}
          strokeLinecap="round"
        />
        
        {/* 进度弧 */}
        <path
          d={`M ${strokeWidth / 2} ${size / 2} 
             A ${radius} ${radius} 0 1 1 ${size - strokeWidth / 2} ${size / 2}`}
          fill="none"
          stroke={scoreColor}
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={strokeDashoffset}
          className="transition-all duration-1000 ease-out"
        />
        
        {/* 刻度标记 */}
        {[0, 1, 2, 3, 4].map((i) => {
          const angle = -180 + (i * 45)
          const x1 = size / 2 + (radius - 20) * Math.cos((angle * Math.PI) / 180)
          const y1 = size / 2 + (radius - 20) * Math.sin((angle * Math.PI) / 180)
          const x2 = size / 2 + (radius - 10) * Math.cos((angle * Math.PI) / 180)
          const y2 = size / 2 + (radius - 10) * Math.sin((angle * Math.PI) / 180)
          return (
            <line
              key={i}
              x1={x1}
              y1={y1}
              x2={x2}
              y2={y2}
              stroke="hsl(220, 13%, 91%)"
              strokeWidth={2}
            />
          )
        })}
      </svg>
      
      {/* 中心内容 */}
      <div className="absolute inset-0 flex flex-col items-center justify-center pt-4">
        <span className="text-5xl font-bold tracking-tight" style={{ color: scoreColor }}>
          {score}
        </span>
        <span 
          className="mt-1 px-3 py-1 rounded-full text-sm font-semibold"
          style={{ 
            backgroundColor: `${scoreColor}15`,
            color: scoreColor
          }}
        >
          {level}
        </span>
      </div>
    </div>
  )
}
