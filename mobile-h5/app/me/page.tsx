'use client'

import * as React from "react"
import { useRouter } from "next/navigation"
import { cn } from "@/lib/utils"
import { TabBar } from "@/components/tab-bar"
import {
  ChevronRight,
  Star,
  Gift,
  FileText,
  Bell,
  Settings,
  HelpCircle,
  Shield,
  Award,
  Calendar,
  Camera,
  Heart,
  LogOut,
  TrendingUp,
  Clock,
  MapPin
} from "lucide-react"

// 菜单配置
const menuItems = [
  {
    title: '我的服务',
    items: [
      { id: 'reports', label: '我的上报', icon: Camera, badge: 2 },
      { id: 'activities', label: '我的活动', icon: Calendar, badge: null },
      { id: 'exchanges', label: '我的兑换', icon: Gift, badge: null },
      { id: 'honors', label: '荣誉榜单', icon: Award, badge: null },
    ]
  },
  {
    title: '更多功能',
    items: [
      { id: 'notifications', label: '消息通知', icon: Bell, badge: 3 },
      { id: 'help', label: '帮助中心', icon: HelpCircle, badge: null },
      { id: 'settings', label: '设置', icon: Settings, badge: null },
    ]
  },
]

// 近期活动
const recentActivities = [
  { id: 1, title: '参与社区志愿活动', points: '+20', time: '2025-01-14', icon: Heart },
  { id: 2, title: '按时缴纳物业费', points: '+5', time: '2025-01-10', icon: Shield },
  { id: 3, title: '问题上报被采纳', points: '+2', time: '2025-01-08', icon: Camera },
]

export default function MePage() {
  const router = useRouter()
  const [userInfo] = React.useState({
    name: '张三',
    phone: '138****8888',
    avatar: '张',
    level: '优秀居民',
    creditScore: 752,
    points: 1280,
    reportCount: 15,
    activityCount: 8,
  })

  return (
    <div className="min-h-screen bg-slate-50 pb-24">
      {/* 顶部用户信息 */}
      <div className="gradient-primary pt-12 pb-24 px-4 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-48 h-48 rounded-full bg-white/10 -translate-y-1/2 translate-x-1/4" />
        
        <div className="relative flex items-center gap-4">
          <div className="h-16 w-16 rounded-2xl bg-white/20 flex items-center justify-center text-2xl font-bold text-white">
            {userInfo.avatar}
          </div>
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-1">
              <h2 className="text-xl font-bold text-white">{userInfo.name}</h2>
              <span className="px-2 py-0.5 rounded-full bg-white/20 text-xs text-white">{userInfo.level}</span>
            </div>
            <p className="text-sm text-white/70">{userInfo.phone}</p>
          </div>
          <button className="h-10 w-10 rounded-full bg-white/20 flex items-center justify-center">
            <Settings className="h-5 w-5 text-white" />
          </button>
        </div>
      </div>

      {/* 数据卡片 */}
      <div className="px-4 -mt-16 relative z-10">
        <div className="bg-white rounded-2xl p-4 shadow-card">
          <div className="grid grid-cols-4 gap-4 text-center">
            <button onClick={() => router.push('/credit')} className="space-y-1">
              <div className="text-xl font-bold text-primary">{userInfo.creditScore}</div>
              <div className="text-xs text-slate-500">信用分</div>
            </button>
            <button onClick={() => router.push('/points')} className="space-y-1">
              <div className="text-xl font-bold text-purple-600">{userInfo.points}</div>
              <div className="text-xs text-slate-500">积分</div>
            </button>
            <button onClick={() => router.push('/me/reports')} className="space-y-1">
              <div className="text-xl font-bold text-orange-600">{userInfo.reportCount}</div>
              <div className="text-xs text-slate-500">上报</div>
            </button>
            <button onClick={() => router.push('/me/activities')} className="space-y-1">
              <div className="text-xl font-bold text-blue-600">{userInfo.activityCount}</div>
              <div className="text-xs text-slate-500">活动</div>
            </button>
          </div>
        </div>
      </div>

      {/* 近期动态 */}
      <div className="px-4 mt-6">
        <div className="bg-white rounded-2xl overflow-hidden shadow-card">
          <div className="flex items-center justify-between px-4 py-3 border-b border-slate-100">
            <div className="flex items-center gap-2">
              <TrendingUp className="h-4 w-4 text-primary" />
              <span className="font-semibold text-slate-900">近期动态</span>
            </div>
            <button className="text-xs text-slate-400 flex items-center gap-0.5">
              更多
              <ChevronRight className="h-3 w-3" />
            </button>
          </div>
          <div className="divide-y divide-slate-100">
            {recentActivities.map((activity) => {
              const Icon = activity.icon
              return (
                <div key={activity.id} className="px-4 py-3 flex items-center gap-3">
                  <div className="h-10 w-10 rounded-xl bg-primary/10 flex items-center justify-center">
                    <Icon className="h-5 w-5 text-primary" />
                  </div>
                  <div className="flex-1">
                    <p className="text-sm text-slate-700">{activity.title}</p>
                    <span className="text-xs text-slate-400">{activity.time}</span>
                  </div>
                  <span className="text-sm font-semibold text-emerald-600">{activity.points}</span>
                </div>
              )
            })}
          </div>
        </div>
      </div>

      {/* 菜单列表 */}
      {menuItems.map((section) => (
        <div key={section.title} className="px-4 mt-6">
          <h3 className="text-sm text-slate-500 mb-2 px-1">{section.title}</h3>
          <div className="bg-white rounded-2xl overflow-hidden shadow-card divide-y divide-slate-100">
            {section.items.map((item) => {
              const Icon = item.icon
              return (
                <button
                  key={item.id}
                  onClick={() => router.push(`/me/${item.id}`)}
                  className="w-full px-4 py-3.5 flex items-center gap-3 hover:bg-slate-50 transition-colors"
                >
                  <div className="h-9 w-9 rounded-xl bg-slate-100 flex items-center justify-center">
                    <Icon className="h-5 w-5 text-slate-600" />
                  </div>
                  <span className="flex-1 text-left text-sm text-slate-700">{item.label}</span>
                  {item.badge && (
                    <span className="h-5 min-w-[20px] px-1.5 rounded-full bg-red-500 text-white text-xs flex items-center justify-center">
                      {item.badge}
                    </span>
                  )}
                  <ChevronRight className="h-4 w-4 text-slate-300" />
                </button>
              )
            })}
          </div>
        </div>
      ))}

      {/* 退出登录 */}
      <div className="px-4 mt-6 mb-8">
        <button className="w-full py-3 rounded-2xl border border-slate-200 text-slate-500 text-sm font-medium flex items-center justify-center gap-2">
          <LogOut className="h-4 w-4" />
          退出登录
        </button>
      </div>

      <TabBar />
    </div>
  )
}
