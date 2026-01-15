'use client'

import * as React from "react"
import { useRouter } from "next/navigation"
import { cn } from "@/lib/utils"
import { TabBar } from "@/components/tab-bar"
import {
  Bell,
  ChevronRight,
  Star,
  Gift,
  FileText,
  Calendar,
  MessageSquare,
  Shield,
  TrendingUp,
  Award,
  Sparkles,
  Camera,
  Users,
  MapPin,
  Clock,
  Zap,
  Heart,
  AlertCircle
} from "lucide-react"

// 快捷入口配置
const quickActions = [
  { id: 'credit', label: '信用查询', icon: Star, color: 'bg-teal-500', href: '/credit' },
  { id: 'report', label: '问题上报', icon: Camera, color: 'bg-orange-500', href: '/report' },
  { id: 'points', label: '我的积分', icon: Gift, color: 'bg-purple-500', href: '/points' },
  { id: 'activity', label: '社区活动', icon: Calendar, color: 'bg-blue-500', href: '/activities' },
  { id: 'honor', label: '红榜公示', icon: Award, color: 'bg-rose-500', href: '/honor' },
  { id: 'service', label: '便民服务', icon: Heart, color: 'bg-pink-500', href: '/service' },
  { id: 'ai', label: 'AI助手', icon: Sparkles, color: 'bg-indigo-500', href: '/ai' },
  { id: 'more', label: '更多', icon: Zap, color: 'bg-slate-400', href: '/more' },
]

// 公告数据
const notices = [
  { id: 1, title: '关于开展社区信用积分兑换活动的通知', time: '2025-01-15', type: 'important' },
  { id: 2, title: '翠苑街道志愿者招募中，参与可获信用加分', time: '2025-01-14', type: 'activity' },
  { id: 3, title: '本月信用之星评选结果公示', time: '2025-01-13', type: 'honor' },
]

// 活动数据
const activities = [
  {
    id: 1,
    title: '社区义务清扫活动',
    image: '🌳',
    date: '1月20日 09:00',
    location: '翠苑公园',
    points: 50,
    enrolled: 28,
    total: 40
  },
  {
    id: 2,
    title: '邻里互助帮扶行动',
    image: '🤝',
    date: '1月22日 14:00',
    location: '社区服务中心',
    points: 30,
    enrolled: 15,
    total: 20
  },
]

export default function HomePage() {
  const router = useRouter()
  const [creditScore] = React.useState(752)
  const [creditLevel] = React.useState('优秀')
  const [points] = React.useState(1280)

  // 计算信用分进度
  const progress = Math.min((creditScore / 900) * 100, 100)

  return (
    <div className="min-h-screen bg-slate-50 pb-24">
      {/* 顶部渐变区域 */}
      <div className="gradient-primary pt-12 pb-32 px-4 relative overflow-hidden">
        {/* 装饰圆形 */}
        <div className="absolute top-0 right-0 w-48 h-48 rounded-full bg-white/10 -translate-y-1/2 translate-x-1/4" />
        <div className="absolute bottom-0 left-0 w-32 h-32 rounded-full bg-white/5 translate-y-1/2 -translate-x-1/4" />
        
        {/* 顶部栏 */}
        <div className="relative flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-full bg-white/20 flex items-center justify-center">
              <Shield className="h-5 w-5 text-white" />
            </div>
            <div className="text-white">
              <h1 className="text-lg font-bold">信用社区</h1>
              <p className="text-xs text-white/70">翠苑街道</p>
            </div>
          </div>
          <button 
            onClick={() => router.push('/notifications')}
            className="relative h-10 w-10 rounded-full bg-white/20 flex items-center justify-center"
          >
            <Bell className="h-5 w-5 text-white" />
            <span className="absolute -top-1 -right-1 h-5 w-5 rounded-full bg-red-500 text-white text-xs flex items-center justify-center font-bold">3</span>
          </button>
        </div>

        {/* 信用分卡片 */}
        <div className="relative bg-white rounded-3xl p-5 shadow-xl">
          <div className="flex items-center justify-between">
            {/* 左侧：信用分 */}
            <div className="flex-1">
              <div className="flex items-baseline gap-2 mb-2">
                <span className="text-5xl font-bold text-slate-900">{creditScore}</span>
                <span className="text-sm text-slate-500">分</span>
              </div>
              <div className="flex items-center gap-2 mb-4">
                <span className={cn(
                  "px-2 py-0.5 rounded-full text-xs font-semibold",
                  creditLevel === '优秀' && "bg-emerald-100 text-emerald-700",
                  creditLevel === '良好' && "bg-blue-100 text-blue-700",
                  creditLevel === '一般' && "bg-amber-100 text-amber-700"
                )}>
                  {creditLevel}
                </span>
                <div className="flex items-center gap-1 text-emerald-600 text-xs">
                  <TrendingUp className="h-3 w-3" />
                  <span>较上月 +12</span>
                </div>
              </div>
              <button 
                onClick={() => router.push('/credit')}
                className="flex items-center gap-1 text-sm text-primary font-medium"
              >
                查看信用详情
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>

            {/* 右侧：信用环 */}
            <div className="relative">
              <svg width="100" height="100" viewBox="0 0 100 100" className="transform -rotate-90">
                <circle
                  cx="50"
                  cy="50"
                  r="40"
                  fill="none"
                  stroke="#e2e8f0"
                  strokeWidth="8"
                />
                <circle
                  cx="50"
                  cy="50"
                  r="40"
                  fill="none"
                  stroke="url(#creditGradient)"
                  strokeWidth="8"
                  strokeLinecap="round"
                  strokeDasharray="251.2"
                  strokeDashoffset={251.2 - (251.2 * progress / 100)}
                  className="transition-all duration-1000"
                />
                <defs>
                  <linearGradient id="creditGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#14b8a6" />
                    <stop offset="100%" stopColor="#0d9488" />
                  </linearGradient>
                </defs>
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <Star className="h-5 w-5 text-amber-500 mb-1" />
                <span className="text-xs text-slate-500">信用分</span>
              </div>
            </div>
          </div>

          {/* 积分信息 */}
          <div className="mt-4 pt-4 border-t border-slate-100 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Gift className="h-4 w-4 text-purple-500" />
              <span className="text-sm text-slate-600">可用积分</span>
              <span className="text-lg font-bold text-purple-600">{points}</span>
            </div>
            <button 
              onClick={() => router.push('/mall')}
              className="px-3 py-1.5 rounded-full bg-purple-50 text-purple-600 text-xs font-medium"
            >
              去兑换
            </button>
          </div>
        </div>
      </div>

      {/* 快捷入口 - 覆盖在渐变区域上 */}
      <div className="px-4 -mt-8 relative z-10">
        <div className="bg-white rounded-2xl p-4 shadow-card">
          <div className="grid grid-cols-4 gap-4">
            {quickActions.map((action) => {
              const Icon = action.icon
              return (
                <button
                  key={action.id}
                  onClick={() => router.push(action.href)}
                  className="flex flex-col items-center gap-2"
                >
                  <div className={cn(
                    "h-12 w-12 rounded-2xl flex items-center justify-center",
                    action.color
                  )}>
                    <Icon className="h-6 w-6 text-white" />
                  </div>
                  <span className="text-xs text-slate-600">{action.label}</span>
                </button>
              )
            })}
          </div>
        </div>
      </div>

      {/* 公告通知 */}
      <div className="px-4 mt-6">
        <div className="bg-white rounded-2xl overflow-hidden shadow-card">
          <div className="flex items-center justify-between px-4 py-3 border-b border-slate-100">
            <div className="flex items-center gap-2">
              <MessageSquare className="h-4 w-4 text-primary" />
              <span className="font-semibold text-slate-900">公告通知</span>
            </div>
            <button 
              onClick={() => router.push('/notices')}
              className="text-xs text-slate-400 flex items-center gap-0.5"
            >
              更多
              <ChevronRight className="h-3 w-3" />
            </button>
          </div>
          <div className="divide-y divide-slate-100">
            {notices.slice(0, 2).map((notice) => (
              <button
                key={notice.id}
                onClick={() => router.push(`/notice/${notice.id}`)}
                className="w-full px-4 py-3 flex items-start gap-3 text-left hover:bg-slate-50 transition-colors"
              >
                <div className={cn(
                  "h-6 w-6 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5",
                  notice.type === 'important' && "bg-red-100",
                  notice.type === 'activity' && "bg-blue-100",
                  notice.type === 'honor' && "bg-amber-100"
                )}>
                  {notice.type === 'important' && <AlertCircle className="h-3.5 w-3.5 text-red-500" />}
                  {notice.type === 'activity' && <Calendar className="h-3.5 w-3.5 text-blue-500" />}
                  {notice.type === 'honor' && <Award className="h-3.5 w-3.5 text-amber-500" />}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm text-slate-700 truncate">{notice.title}</p>
                  <span className="text-xs text-slate-400">{notice.time}</span>
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* 社区活动 */}
      <div className="px-4 mt-6">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <Calendar className="h-4 w-4 text-primary" />
            <span className="font-semibold text-slate-900">社区活动</span>
          </div>
          <button 
            onClick={() => router.push('/activities')}
            className="text-xs text-slate-400 flex items-center gap-0.5"
          >
            更多
            <ChevronRight className="h-3 w-3" />
          </button>
        </div>
        <div className="flex gap-4 overflow-x-auto pb-2 -mx-4 px-4 scrollbar-hide">
          {activities.map((activity) => (
            <button
              key={activity.id}
              onClick={() => router.push(`/activity/${activity.id}`)}
              className="flex-shrink-0 w-64 bg-white rounded-2xl overflow-hidden shadow-card text-left"
            >
              <div className="h-28 bg-gradient-to-br from-teal-100 to-cyan-100 flex items-center justify-center text-5xl">
                {activity.image}
              </div>
              <div className="p-4">
                <h3 className="font-semibold text-slate-900 mb-2">{activity.title}</h3>
                <div className="space-y-1.5 text-xs text-slate-500">
                  <div className="flex items-center gap-1.5">
                    <Clock className="h-3.5 w-3.5" />
                    <span>{activity.date}</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <MapPin className="h-3.5 w-3.5" />
                    <span>{activity.location}</span>
                  </div>
                </div>
                <div className="flex items-center justify-between mt-3 pt-3 border-t border-slate-100">
                  <div className="flex items-center gap-1">
                    <Gift className="h-3.5 w-3.5 text-amber-500" />
                    <span className="text-xs text-amber-600 font-medium">+{activity.points}积分</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Users className="h-3.5 w-3.5 text-slate-400" />
                    <span className="text-xs text-slate-500">{activity.enrolled}/{activity.total}</span>
                  </div>
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* AI助手入口 */}
      <div className="px-4 mt-6">
        <button
          onClick={() => router.push('/ai')}
          className="w-full bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 rounded-2xl p-4 text-white relative overflow-hidden"
        >
          <div className="absolute top-0 right-0 w-24 h-24 rounded-full bg-white/10 -translate-y-1/2 translate-x-1/2" />
          <div className="relative flex items-center gap-4">
            <div className="h-14 w-14 rounded-2xl bg-white/20 flex items-center justify-center">
              <Sparkles className="h-7 w-7 text-white" />
            </div>
            <div className="text-left">
              <h3 className="font-bold text-lg mb-1">AI智能助手</h3>
              <p className="text-sm text-white/80">信用查询、政策咨询、问题解答</p>
            </div>
            <ChevronRight className="h-6 w-6 text-white/60 ml-auto" />
          </div>
        </button>
      </div>

      {/* 底部导航 */}
      <TabBar />
    </div>
  )
}
