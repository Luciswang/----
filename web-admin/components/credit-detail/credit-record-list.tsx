'use client'

import * as React from 'react'
import { cn } from '@/lib/utils'
import { TrendingUp, TrendingDown, Calendar, FileText, Award, AlertTriangle, CheckCircle } from 'lucide-react'

interface CreditRecord {
  id: string
  date: string
  type: 'increase' | 'decrease'
  category: string
  description: string
  points: number
  source: string
  status: 'verified' | 'pending' | 'disputed'
}

interface CreditRecordListProps {
  records: CreditRecord[]
  className?: string
  onViewDetail?: (record: CreditRecord) => void
}

export function CreditRecordList({ records, className, onViewDetail }: CreditRecordListProps) {
  const getTypeIcon = (type: string) => {
    if (type === 'increase') return <TrendingUp className="h-4 w-4 text-success" />
    return <TrendingDown className="h-4 w-4 text-destructive" />
  }

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'verified':
        return (
          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-success/10 text-success text-xs">
            <CheckCircle className="h-3 w-3" />
            已核实
          </span>
        )
      case 'pending':
        return (
          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-warning/10 text-warning text-xs">
            <Calendar className="h-3 w-3" />
            待核实
          </span>
        )
      case 'disputed':
        return (
          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-destructive/10 text-destructive text-xs">
            <AlertTriangle className="h-3 w-3" />
            有异议
          </span>
        )
      default:
        return null
    }
  }

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case '志愿服务':
        return <Award className="h-4 w-4" />
      case '社区活动':
        return <Calendar className="h-4 w-4" />
      case '合同履约':
        return <FileText className="h-4 w-4" />
      case '违规处罚':
        return <AlertTriangle className="h-4 w-4" />
      default:
        return <FileText className="h-4 w-4" />
    }
  }

  return (
    <div className={cn("space-y-3", className)}>
      {records.map((record) => (
        <div 
          key={record.id}
          className="flex items-center gap-4 p-4 rounded-xl border bg-card hover:shadow-soft transition-all cursor-pointer group"
          onClick={() => onViewDetail?.(record)}
        >
          {/* 类型指示 */}
          <div className={cn(
            "h-10 w-10 rounded-full flex items-center justify-center flex-shrink-0",
            record.type === 'increase' ? 'bg-success/10' : 'bg-destructive/10'
          )}>
            {getTypeIcon(record.type)}
          </div>

          {/* 主要信息 */}
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 mb-1">
              <span className="text-sm font-medium text-foreground">{record.description}</span>
              {getStatusBadge(record.status)}
            </div>
            <div className="flex items-center gap-3 text-xs text-muted-foreground">
              <span className="flex items-center gap-1">
                {getCategoryIcon(record.category)}
                {record.category}
              </span>
              <span>来源: {record.source}</span>
              <span>{record.date}</span>
            </div>
          </div>

          {/* 积分变化 */}
          <div className={cn(
            "text-right flex-shrink-0",
            record.type === 'increase' ? 'text-success' : 'text-destructive'
          )}>
            <div className="text-lg font-bold">
              {record.type === 'increase' ? '+' : '-'}{record.points}
            </div>
            <div className="text-xs text-muted-foreground">积分</div>
          </div>
        </div>
      ))}
    </div>
  )
}
