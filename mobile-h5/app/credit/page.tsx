'use client'

import * as React from "react"
import { useRouter } from "next/navigation"
import { cn } from "@/lib/utils"
import {
  ChevronLeft,
  Star,
  TrendingUp,
  TrendingDown,
  Calendar,
  FileText,
  Shield,
  Award,
  Heart,
  Camera,
  AlertCircle,
  ChevronRight,
  Info
} from "lucide-react"

// 信用记录
const creditRecords = [
  { id: 1, title: '参与社区志愿活动', change: +20, time: '2025-01-14', type: 'activity', icon: Heart },
  { id: 2, title: '按时缴纳物业费', change: +5, time: '2025-01-10', type: 'payment', icon: Shield },
  { id: 3, title: '问题上报被采纳', change: +2, time: '2025-01-08', type: 'report', icon: Camera },
  { id: 4, title: '获得邻里好评', change: +3, time: '2025-01-05', type: 'praise', icon: Award },
  { id: 5, title: '违规停车扣分', change: -10, time: '2025-01-03', type: 'violation', icon: AlertCircle },
]

// 信用维度
const creditDimensions = [
  { name: '履约践诺', score: 92, max: 100 },
  { name: '社会公德', score: 88, max: 100 },
  { name: '邻里和谐', score: 95, max: 100 },
  { name: '社区贡献', score: 78, max: 100 },
]

export default function CreditPage() {
  const router = useRouter()
  const [creditScore] = React.useState(752)
  const [creditLevel] = React.useState('优秀')
  const [monthChange] = React.useState(+12)

  const progress = Math.min((creditScore / 900) * 100, 100)

  return (
    <div className="min-h-screen bg-slate-50">
      {/* 顶部导航 */}
      <header className="sticky top-0 z-50 gradient-primary safe-area-top">
        <div className="flex items-center justify-between px-4 h-14">
          <button onClick={() => router.back()} className="p-2 -ml-2">
            <ChevronLeft className="h-6 w-6 text-white" />
          </button>
          <span className="font-semibold text-white">信用详情</span>
          <button className="p-2">
            <Info className="h-5 w-5 text-white/80" />
          </button>
        </div>
      </header>

      {/* 信用分展示 */}
      <div className="gradient-primary px-4 pb-8">
        <div className="flex flex-col items-center py-8">
          {/* 信用环 */}
          <div className="relative mb-4">
            <svg width="180" height="180" viewBox="0 0 180 180" className="transform -rotate-90">
              <circle
                cx="90"
                cy="90"
                r="80"
                fill="none"
                stroke="rgba(255,255,255,0.2)"
                strokeWidth="12"
              />
              <circle
                cx="90"
                cy="90"
                r="80"
                fill="none"
                stroke="white"
                strokeWidth="12"
                strokeLinecap="round"
                strokeDasharray="502.4"
                strokeDashoffset={502.4 - (502.4 * progress / 100)}
                className="transition-all duration-1000"
              />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center text-white">
              <span className="text-5xl font-bold">{creditScore}</span>
              <span className="text-sm text-white/70 mt-1">信用分</span>
            </div>
          </div>

          {/* 等级和变化 */}
          <div className="flex items-center gap-4">
            <span className="px-3 py-1 rounded-full bg-white/20 text-white text-sm font-medium">
              {creditLevel}
            </span>
            <div className={cn(
              "flex items-center gap-1 text-sm",
              monthChange >= 0 ? "text-emerald-300" : "text-rose-300"
            )}>
              {monthChange >= 0 ? (
                <TrendingUp className="h-4 w-4" />
              ) : (
                <TrendingDown className="h-4 w-4" />
              )}
              <span>本月 {monthChange >= 0 ? '+' : ''}{monthChange}</span>
            </div>
          </div>
        </div>
      </div>

      {/* 信用维度 */}
      <div className="px-4 -mt-4">
        <div className="bg-white rounded-2xl p-4 shadow-card">
          <h3 className="font-semibold text-slate-900 mb-4">信用维度</h3>
          <div className="space-y-4">
            {creditDimensions.map((dim) => (
              <div key={dim.name}>
                <div className="flex items-center justify-between text-sm mb-1.5">
                  <span className="text-slate-600">{dim.name}</span>
                  <span className="font-semibold text-primary">{dim.score}分</span>
                </div>
                <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                  <div
                    className="h-full gradient-primary rounded-full transition-all duration-500"
                    style={{ width: `${(dim.score / dim.max) * 100}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* 等级说明 */}
      <div className="px-4 mt-4">
        <div className="bg-gradient-to-r from-amber-50 to-orange-50 rounded-2xl p-4 border border-amber-200">
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-xl bg-amber-100 flex items-center justify-center">
              <Award className="h-5 w-5 text-amber-600" />
            </div>
            <div>
              <h4 className="font-semibold text-slate-900">优秀居民</h4>
              <p className="text-xs text-slate-500 mt-0.5">享有社区优先服务、积分加倍等权益</p>
            </div>
          </div>
        </div>
      </div>

      {/* 信用记录 */}
      <div className="px-4 mt-6">
        <div className="flex items-center justify-between mb-3">
          <h3 className="font-semibold text-slate-900">信用记录</h3>
          <button className="text-xs text-slate-400 flex items-center gap-0.5">
            全部记录
            <ChevronRight className="h-3 w-3" />
          </button>
        </div>
        <div className="bg-white rounded-2xl overflow-hidden shadow-card divide-y divide-slate-100">
          {creditRecords.map((record) => {
            const Icon = record.icon
            return (
              <div key={record.id} className="px-4 py-3 flex items-center gap-3">
                <div className={cn(
                  "h-10 w-10 rounded-xl flex items-center justify-center",
                  record.change >= 0 ? "bg-emerald-100" : "bg-rose-100"
                )}>
                  <Icon className={cn(
                    "h-5 w-5",
                    record.change >= 0 ? "text-emerald-600" : "text-rose-600"
                  )} />
                </div>
                <div className="flex-1">
                  <p className="text-sm text-slate-700">{record.title}</p>
                  <span className="text-xs text-slate-400">{record.time}</span>
                </div>
                <span className={cn(
                  "text-sm font-bold",
                  record.change >= 0 ? "text-emerald-600" : "text-rose-600"
                )}>
                  {record.change >= 0 ? '+' : ''}{record.change}
                </span>
              </div>
            )
          })}
        </div>
      </div>

      {/* 提升建议 */}
      <div className="px-4 mt-6 pb-8">
        <h3 className="font-semibold text-slate-900 mb-3">提升建议</h3>
        <div className="space-y-3">
          <div className="bg-white rounded-2xl p-4 shadow-card flex items-center gap-3">
            <div className="h-10 w-10 rounded-xl bg-blue-100 flex items-center justify-center">
              <Calendar className="h-5 w-5 text-blue-600" />
            </div>
            <div className="flex-1">
              <p className="text-sm font-medium text-slate-700">参与社区活动</p>
              <p className="text-xs text-slate-400 mt-0.5">可获得 10-20 信用分</p>
            </div>
            <button className="px-3 py-1.5 rounded-full bg-primary/10 text-primary text-xs font-medium">
              去参与
            </button>
          </div>
          <div className="bg-white rounded-2xl p-4 shadow-card flex items-center gap-3">
            <div className="h-10 w-10 rounded-xl bg-orange-100 flex items-center justify-center">
              <Camera className="h-5 w-5 text-orange-600" />
            </div>
            <div className="flex-1">
              <p className="text-sm font-medium text-slate-700">积极上报问题</p>
              <p className="text-xs text-slate-400 mt-0.5">可获得 2-5 信用分</p>
            </div>
            <button className="px-3 py-1.5 rounded-full bg-primary/10 text-primary text-xs font-medium">
              去上报
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
