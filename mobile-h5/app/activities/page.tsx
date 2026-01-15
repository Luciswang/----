'use client'

import * as React from "react"
import { useRouter } from "next/navigation"
import { cn } from "@/lib/utils"
import { TabBar } from "@/components/tab-bar"
import {
  ChevronLeft,
  Calendar,
  MapPin,
  Clock,
  Users,
  Gift,
  Filter,
  CheckCircle
} from "lucide-react"

// 活动分类
const categories = [
  { id: 'all', label: '全部' },
  { id: 'volunteer', label: '志愿服务' },
  { id: 'culture', label: '文化活动' },
  { id: 'sports', label: '健身运动' },
  { id: 'learning', label: '学习讲座' },
]

// 活动数据
const activities = [
  {
    id: 1,
    title: '社区义务清扫活动',
    description: '一起美化我们的家园，参与可获得信用加分',
    image: '🌳',
    date: '2025-01-20',
    time: '09:00-11:00',
    location: '翠苑公园',
    points: 50,
    enrolled: 28,
    total: 40,
    category: 'volunteer',
    status: 'enrolling'
  },
  {
    id: 2,
    title: '邻里互助帮扶行动',
    description: '关爱独居老人，传递社区温暖',
    image: '🤝',
    date: '2025-01-22',
    time: '14:00-16:00',
    location: '社区服务中心',
    points: 30,
    enrolled: 15,
    total: 20,
    category: 'volunteer',
    status: 'enrolling'
  },
  {
    id: 3,
    title: '元宵节猜灯谜',
    description: '欢度佳节，共庆元宵',
    image: '🏮',
    date: '2025-02-12',
    time: '18:00-20:00',
    location: '社区广场',
    points: 20,
    enrolled: 45,
    total: 100,
    category: 'culture',
    status: 'enrolling'
  },
  {
    id: 4,
    title: '健康跑步活动',
    description: '每周六晨跑，增强体质',
    image: '🏃',
    date: '每周六',
    time: '07:00-08:00',
    location: '翠苑公园',
    points: 10,
    enrolled: 35,
    total: 50,
    category: 'sports',
    status: 'enrolling'
  },
  {
    id: 5,
    title: '家庭教育讲座',
    description: '专家指导，科学育儿',
    image: '📚',
    date: '2025-01-25',
    time: '14:00-16:00',
    location: '社区会议室',
    points: 15,
    enrolled: 20,
    total: 30,
    category: 'learning',
    status: 'full'
  },
]

export default function ActivitiesPage() {
  const router = useRouter()
  const [activeCategory, setActiveCategory] = React.useState('all')
  const [showEnrollModal, setShowEnrollModal] = React.useState(false)
  const [selectedActivity, setSelectedActivity] = React.useState<typeof activities[0] | null>(null)
  const [enrollSuccess, setEnrollSuccess] = React.useState(false)

  const filteredActivities = activeCategory === 'all'
    ? activities
    : activities.filter(a => a.category === activeCategory)

  const handleEnroll = (activity: typeof activities[0]) => {
    setSelectedActivity(activity)
    setShowEnrollModal(true)
  }

  const confirmEnroll = () => {
    setEnrollSuccess(true)
    setTimeout(() => {
      setShowEnrollModal(false)
      setEnrollSuccess(false)
      setSelectedActivity(null)
    }, 2000)
  }

  return (
    <div className="min-h-screen bg-slate-50 pb-24">
      {/* 顶部导航 */}
      <header className="sticky top-0 z-50 glass border-b border-slate-200/50 safe-area-top">
        <div className="flex items-center justify-between px-4 h-14">
          <button onClick={() => router.back()} className="p-2 -ml-2">
            <ChevronLeft className="h-6 w-6 text-slate-700" />
          </button>
          <span className="font-semibold text-slate-900">社区活动</span>
          <button className="p-2">
            <Filter className="h-5 w-5 text-slate-500" />
          </button>
        </div>
        
        {/* 分类标签 */}
        <div className="flex overflow-x-auto px-4 py-2 gap-2 scrollbar-hide">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={cn(
                "flex-shrink-0 px-4 py-1.5 rounded-full text-sm font-medium transition-all",
                activeCategory === cat.id
                  ? "gradient-primary text-white"
                  : "bg-white text-slate-600 border border-slate-200"
              )}
            >
              {cat.label}
            </button>
          ))}
        </div>
      </header>

      {/* 活动列表 */}
      <div className="px-4 py-4 space-y-4">
        {filteredActivities.map((activity) => (
          <div
            key={activity.id}
            className="bg-white rounded-2xl overflow-hidden shadow-card"
          >
            <div className="h-32 bg-gradient-to-br from-teal-100 to-cyan-100 flex items-center justify-center text-6xl relative">
              {activity.image}
              {activity.status === 'full' && (
                <div className="absolute top-3 right-3 px-2 py-1 rounded-full bg-slate-500 text-white text-xs">
                  已满员
                </div>
              )}
            </div>
            <div className="p-4">
              <h3 className="font-bold text-slate-900 mb-1">{activity.title}</h3>
              <p className="text-sm text-slate-500 mb-3">{activity.description}</p>
              
              <div className="space-y-2 text-sm text-slate-600 mb-4">
                <div className="flex items-center gap-2">
                  <Calendar className="h-4 w-4 text-slate-400" />
                  <span>{activity.date}</span>
                  <Clock className="h-4 w-4 text-slate-400 ml-2" />
                  <span>{activity.time}</span>
                </div>
                <div className="flex items-center gap-2">
                  <MapPin className="h-4 w-4 text-slate-400" />
                  <span>{activity.location}</span>
                </div>
              </div>

              <div className="flex items-center justify-between pt-3 border-t border-slate-100">
                <div className="flex items-center gap-4">
                  <div className="flex items-center gap-1">
                    <Gift className="h-4 w-4 text-amber-500" />
                    <span className="text-sm text-amber-600 font-medium">+{activity.points}积分</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Users className="h-4 w-4 text-slate-400" />
                    <span className="text-sm text-slate-500">{activity.enrolled}/{activity.total}</span>
                  </div>
                </div>
                <button
                  onClick={() => handleEnroll(activity)}
                  disabled={activity.status === 'full'}
                  className={cn(
                    "px-4 py-2 rounded-lg text-sm font-medium transition-all",
                    activity.status === 'full'
                      ? "bg-slate-100 text-slate-400"
                      : "gradient-primary text-white shadow-button"
                  )}
                >
                  {activity.status === 'full' ? '已满员' : '立即报名'}
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* 报名确认弹窗 */}
      {showEnrollModal && selectedActivity && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/50" onClick={() => !enrollSuccess && setShowEnrollModal(false)} />
          <div className="relative bg-white rounded-2xl w-full max-w-sm p-6 animate-scale-in">
            {enrollSuccess ? (
              <div className="text-center py-4">
                <div className="h-16 w-16 rounded-full bg-emerald-100 flex items-center justify-center mx-auto mb-4">
                  <CheckCircle className="h-8 w-8 text-emerald-500" />
                </div>
                <h3 className="text-lg font-bold text-slate-900 mb-2">报名成功</h3>
                <p className="text-sm text-slate-500">活动当天请准时参加哦~</p>
              </div>
            ) : (
              <>
                <h3 className="text-lg font-bold text-slate-900 text-center mb-4">确认报名</h3>
                <div className="p-4 bg-slate-50 rounded-xl mb-4">
                  <h4 className="font-medium text-slate-900 mb-2">{selectedActivity.title}</h4>
                  <div className="space-y-1.5 text-sm text-slate-500">
                    <div className="flex items-center gap-2">
                      <Calendar className="h-4 w-4" />
                      <span>{selectedActivity.date} {selectedActivity.time}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <MapPin className="h-4 w-4" />
                      <span>{selectedActivity.location}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Gift className="h-4 w-4 text-amber-500" />
                      <span className="text-amber-600">参与可获 +{selectedActivity.points} 积分</span>
                    </div>
                  </div>
                </div>
                <div className="flex gap-3">
                  <button
                    onClick={() => setShowEnrollModal(false)}
                    className="flex-1 py-3 rounded-xl border border-slate-200 text-slate-600 font-medium"
                  >
                    取消
                  </button>
                  <button
                    onClick={confirmEnroll}
                    className="flex-1 py-3 rounded-xl gradient-primary text-white font-medium"
                  >
                    确认报名
                  </button>
                </div>
              </>
            )}
          </div>
        </div>
      )}

      <TabBar />
    </div>
  )
}
