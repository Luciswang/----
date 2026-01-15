'use client'

import * as React from "react"
import { Sidebar } from "@/components/sidebar"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { useToast } from "@/components/ui/toast"
import { 
  Calendar,
  Users,
  MapPin,
  Clock,
  Plus,
  Search,
  Filter,
  Eye,
  Edit,
  Trash2,
  CheckCircle,
  XCircle,
  UserCheck,
  UserX,
  TrendingUp,
  BarChart3,
  PieChart,
  Share2,
  Copy,
  QrCode,
  Megaphone,
  Gift,
  Heart,
  Star,
  ChevronRight,
  CalendarDays,
  Target,
  Award,
  Camera,
  FileText
} from "lucide-react"

// 活动数据
const activities = [
  {
    id: 1,
    title: "社区春节联欢晚会",
    type: "文化活动",
    typeColor: "bg-pink-100 text-pink-700",
    image: "🎉",
    date: "2026-01-28",
    time: "19:00-21:30",
    location: "社区文化活动中心",
    maxParticipants: 200,
    currentParticipants: 186,
    checkedIn: 0,
    status: "upcoming",
    description: "欢度新春，共享欢乐！精彩节目、抽奖环节等你来参与",
    organizer: "社区文化部",
    points: 50
  },
  {
    id: 2,
    title: "志愿者服务培训",
    type: "公益活动",
    typeColor: "bg-emerald-100 text-emerald-700",
    image: "🤝",
    date: "2026-01-20",
    time: "09:00-12:00",
    location: "社区会议室A",
    maxParticipants: 50,
    currentParticipants: 45,
    checkedIn: 42,
    status: "ongoing",
    description: "提升志愿服务技能，学习急救知识和沟通技巧",
    organizer: "志愿者协会",
    points: 30
  },
  {
    id: 3,
    title: "亲子手工DIY",
    type: "亲子活动",
    typeColor: "bg-orange-100 text-orange-700",
    image: "🎨",
    date: "2026-01-15",
    time: "14:00-16:00",
    location: "社区活动室B",
    maxParticipants: 30,
    currentParticipants: 30,
    checkedIn: 28,
    status: "completed",
    description: "和孩子一起制作新年装饰品，增进亲子关系",
    organizer: "妇联",
    points: 20
  },
  {
    id: 4,
    title: "健康讲座：冬季养生",
    type: "健康活动",
    typeColor: "bg-blue-100 text-blue-700",
    image: "🏥",
    date: "2026-01-12",
    time: "10:00-11:30",
    location: "社区卫生服务中心",
    maxParticipants: 80,
    currentParticipants: 76,
    checkedIn: 71,
    status: "completed",
    description: "专业医生讲解冬季保健知识，免费健康咨询",
    organizer: "卫生健康部",
    points: 25
  }
]

// 报名人员数据
const registrations = [
  { id: 1, name: "王建国", phone: "138****5678", time: "2026-01-10 09:30", status: "confirmed", checkedIn: true },
  { id: 2, name: "李梅花", phone: "139****1234", time: "2026-01-10 10:15", status: "confirmed", checkedIn: true },
  { id: 3, name: "张志强", phone: "137****9876", time: "2026-01-11 14:20", status: "confirmed", checkedIn: false },
  { id: 4, name: "刘晓燕", phone: "136****5432", time: "2026-01-11 16:45", status: "pending", checkedIn: false },
  { id: 5, name: "陈伟明", phone: "135****8765", time: "2026-01-12 08:30", status: "confirmed", checkedIn: true }
]

// 统计数据
const stats = {
  totalActivities: 24,
  thisMonth: 8,
  totalParticipants: 1256,
  avgParticipation: 87.5,
  totalCheckins: 1089,
  checkinRate: 86.7
}

export default function ActivitiesPage() {
  const { addToast } = useToast()
  const [activeTab, setActiveTab] = React.useState<'list' | 'registrations' | 'analytics'>('list')
  const [selectedActivity, setSelectedActivity] = React.useState(activities[0])
  const [filterStatus, setFilterStatus] = React.useState<'all' | 'upcoming' | 'ongoing' | 'completed'>('all')

  const filteredActivities = filterStatus === 'all' 
    ? activities 
    : activities.filter(a => a.status === filterStatus)

  const handleCreateActivity = () => {
    addToast({
      type: "info",
      title: "创建活动",
      message: "正在打开活动创建表单...",
    })
  }

  const handleCheckIn = (name: string) => {
    addToast({
      type: "success",
      title: "签到成功",
      message: `${name} 已成功签到`,
    })
  }

  const handleShareActivity = () => {
    addToast({
      type: "success",
      title: "链接已复制",
      message: "活动分享链接已复制到剪贴板",
    })
  }

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'upcoming':
        return <span className="px-2 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-700">即将开始</span>
      case 'ongoing':
        return <span className="px-2 py-1 rounded-full text-xs font-medium bg-emerald-100 text-emerald-700">进行中</span>
      case 'completed':
        return <span className="px-2 py-1 rounded-full text-xs font-medium bg-slate-100 text-slate-600">已结束</span>
      default:
        return null
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-orange-50/20 to-pink-50/10">
      <Sidebar />
      
      <main className="ml-64 min-h-screen">
        {/* Header */}
        <header className="sticky top-0 z-40 bg-white/80 backdrop-blur-md border-b border-slate-200/60">
          <div className="px-8 py-5">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-2xl font-bold text-slate-900">活动运营管理</h1>
                <p className="text-sm text-slate-500 mt-1">发布社区活动，管理报名签到，分析活动效果</p>
              </div>
              <div className="flex items-center gap-3">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                  <input 
                    type="text"
                    placeholder="搜索活动..."
                    className="pl-10 pr-4 py-2 rounded-lg border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary w-64"
                  />
                </div>
                <Button onClick={handleCreateActivity} className="gap-2 bg-gradient-to-r from-orange-500 to-pink-500 hover:from-orange-600 hover:to-pink-600">
                  <Plus className="h-4 w-4" />
                  发布活动
                </Button>
              </div>
            </div>
          </div>
        </header>

        <div className="p-8">
          {/* 统计卡片 */}
          <div className="grid grid-cols-4 gap-6 mb-8">
            <Card className="bg-gradient-to-br from-orange-500 to-pink-500 text-white border-0 shadow-lg shadow-orange-500/20 overflow-hidden relative">
              <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2" />
              <CardContent className="p-6 relative">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-orange-100 text-sm">累计活动</p>
                    <p className="text-3xl font-bold mt-1">{stats.totalActivities}</p>
                    <p className="text-orange-200 text-xs mt-1">本月 {stats.thisMonth} 场</p>
                  </div>
                  <div className="h-14 w-14 rounded-2xl bg-white/20 flex items-center justify-center">
                    <Calendar className="h-7 w-7" />
                  </div>
                </div>
              </CardContent>
            </Card>
            
            <Card className="bg-gradient-to-br from-blue-500 to-indigo-600 text-white border-0 shadow-lg shadow-blue-500/20 overflow-hidden relative">
              <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2" />
              <CardContent className="p-6 relative">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-blue-100 text-sm">参与人次</p>
                    <p className="text-3xl font-bold mt-1">{stats.totalParticipants.toLocaleString()}</p>
                    <p className="text-blue-200 text-xs mt-1 flex items-center gap-1">
                      <TrendingUp className="h-3 w-3" />
                      平均参与率 {stats.avgParticipation}%
                    </p>
                  </div>
                  <div className="h-14 w-14 rounded-2xl bg-white/20 flex items-center justify-center">
                    <Users className="h-7 w-7" />
                  </div>
                </div>
              </CardContent>
            </Card>
            
            <Card className="bg-gradient-to-br from-emerald-500 to-teal-600 text-white border-0 shadow-lg shadow-emerald-500/20 overflow-hidden relative">
              <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2" />
              <CardContent className="p-6 relative">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-emerald-100 text-sm">签到人次</p>
                    <p className="text-3xl font-bold mt-1">{stats.totalCheckins.toLocaleString()}</p>
                    <p className="text-emerald-200 text-xs mt-1 flex items-center gap-1">
                      <CheckCircle className="h-3 w-3" />
                      签到率 {stats.checkinRate}%
                    </p>
                  </div>
                  <div className="h-14 w-14 rounded-2xl bg-white/20 flex items-center justify-center">
                    <UserCheck className="h-7 w-7" />
                  </div>
                </div>
              </CardContent>
            </Card>
            
            <Card className="bg-gradient-to-br from-violet-500 to-purple-600 text-white border-0 shadow-lg shadow-violet-500/20 overflow-hidden relative">
              <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2" />
              <CardContent className="p-6 relative">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-violet-100 text-sm">积分发放</p>
                    <p className="text-3xl font-bold mt-1">35,420</p>
                    <p className="text-violet-200 text-xs mt-1 flex items-center gap-1">
                      <Gift className="h-3 w-3" />
                      激励居民参与
                    </p>
                  </div>
                  <div className="h-14 w-14 rounded-2xl bg-white/20 flex items-center justify-center">
                    <Award className="h-7 w-7" />
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* 标签页切换 */}
          <div className="flex items-center gap-2 mb-6">
            <Button 
              variant={activeTab === 'list' ? 'default' : 'outline'}
              onClick={() => setActiveTab('list')}
              className="gap-2"
            >
              <CalendarDays className="h-4 w-4" />
              活动列表
            </Button>
            <Button 
              variant={activeTab === 'registrations' ? 'default' : 'outline'}
              onClick={() => setActiveTab('registrations')}
              className="gap-2"
            >
              <Users className="h-4 w-4" />
              报名管理
            </Button>
            <Button 
              variant={activeTab === 'analytics' ? 'default' : 'outline'}
              onClick={() => setActiveTab('analytics')}
              className="gap-2"
            >
              <BarChart3 className="h-4 w-4" />
              效果分析
            </Button>
          </div>

          {/* 活动列表 */}
          {activeTab === 'list' && (
            <div className="grid grid-cols-3 gap-6">
              {/* 活动卡片列表 */}
              <div className="col-span-2 space-y-4">
                {/* 筛选 */}
                <div className="flex items-center gap-2 mb-4">
                  {[
                    { key: 'all', label: '全部' },
                    { key: 'upcoming', label: '即将开始' },
                    { key: 'ongoing', label: '进行中' },
                    { key: 'completed', label: '已结束' }
                  ].map((item) => (
                    <Button
                      key={item.key}
                      variant={filterStatus === item.key ? 'default' : 'ghost'}
                      size="sm"
                      onClick={() => setFilterStatus(item.key as any)}
                    >
                      {item.label}
                    </Button>
                  ))}
                </div>

                {/* 活动卡片 */}
                {filteredActivities.map((activity) => (
                  <Card 
                    key={activity.id}
                    className={`overflow-hidden cursor-pointer transition-all hover:shadow-lg ${
                      selectedActivity.id === activity.id ? 'ring-2 ring-primary' : ''
                    }`}
                    onClick={() => setSelectedActivity(activity)}
                  >
                    <div className="flex">
                      {/* 左侧图片/图标 */}
                      <div className="w-32 bg-gradient-to-br from-orange-100 to-pink-100 flex items-center justify-center">
                        <span className="text-5xl">{activity.image}</span>
                      </div>
                      {/* 右侧内容 */}
                      <CardContent className="flex-1 p-5">
                        <div className="flex items-start justify-between mb-3">
                          <div>
                            <div className="flex items-center gap-2 mb-1">
                              <span className={`px-2 py-0.5 rounded text-xs font-medium ${activity.typeColor}`}>
                                {activity.type}
                              </span>
                              {getStatusBadge(activity.status)}
                            </div>
                            <h3 className="text-lg font-semibold text-slate-900">{activity.title}</h3>
                          </div>
                          <div className="flex items-center gap-1">
                            <Button variant="ghost" size="icon" className="h-8 w-8">
                              <Edit className="h-4 w-4" />
                            </Button>
                            <Button variant="ghost" size="icon" className="h-8 w-8 text-red-500 hover:text-red-600">
                              <Trash2 className="h-4 w-4" />
                            </Button>
                          </div>
                        </div>
                        <p className="text-sm text-slate-500 mb-3 line-clamp-1">{activity.description}</p>
                        <div className="flex items-center gap-6 text-sm text-slate-600">
                          <span className="flex items-center gap-1">
                            <CalendarDays className="h-4 w-4 text-slate-400" />
                            {activity.date}
                          </span>
                          <span className="flex items-center gap-1">
                            <Clock className="h-4 w-4 text-slate-400" />
                            {activity.time}
                          </span>
                          <span className="flex items-center gap-1">
                            <MapPin className="h-4 w-4 text-slate-400" />
                            {activity.location}
                          </span>
                        </div>
                        <div className="flex items-center justify-between mt-4 pt-4 border-t border-slate-100">
                          <div className="flex items-center gap-4">
                            <div className="flex items-center gap-1">
                              <Users className="h-4 w-4 text-blue-500" />
                              <span className="text-sm">
                                <span className="font-semibold text-blue-600">{activity.currentParticipants}</span>
                                <span className="text-slate-400">/{activity.maxParticipants}</span>
                              </span>
                            </div>
                            {activity.status !== 'upcoming' && (
                              <div className="flex items-center gap-1">
                                <UserCheck className="h-4 w-4 text-emerald-500" />
                                <span className="text-sm">
                                  <span className="font-semibold text-emerald-600">{activity.checkedIn}</span>
                                  <span className="text-slate-400"> 已签到</span>
                                </span>
                              </div>
                            )}
                          </div>
                          <div className="flex items-center gap-1 text-amber-600">
                            <Gift className="h-4 w-4" />
                            <span className="text-sm font-medium">+{activity.points}积分</span>
                          </div>
                        </div>
                      </CardContent>
                    </div>
                  </Card>
                ))}
              </div>

              {/* 活动详情侧边栏 */}
              <div className="space-y-4">
                <Card>
                  <CardHeader className="pb-3">
                    <div className="flex items-center justify-between">
                      <CardTitle className="text-lg">活动详情</CardTitle>
                      {getStatusBadge(selectedActivity.status)}
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="aspect-video bg-gradient-to-br from-orange-100 to-pink-100 rounded-xl flex items-center justify-center">
                      <span className="text-7xl">{selectedActivity.image}</span>
                    </div>
                    <div>
                      <h3 className="font-semibold text-slate-900 mb-2">{selectedActivity.title}</h3>
                      <p className="text-sm text-slate-500">{selectedActivity.description}</p>
                    </div>
                    <div className="space-y-2 text-sm">
                      <div className="flex items-center gap-2 text-slate-600">
                        <CalendarDays className="h-4 w-4 text-slate-400" />
                        <span>{selectedActivity.date} {selectedActivity.time}</span>
                      </div>
                      <div className="flex items-center gap-2 text-slate-600">
                        <MapPin className="h-4 w-4 text-slate-400" />
                        <span>{selectedActivity.location}</span>
                      </div>
                      <div className="flex items-center gap-2 text-slate-600">
                        <Megaphone className="h-4 w-4 text-slate-400" />
                        <span>主办方: {selectedActivity.organizer}</span>
                      </div>
                    </div>
                    {/* 报名进度 */}
                    <div className="p-4 bg-slate-50 rounded-xl">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm text-slate-600">报名进度</span>
                        <span className="text-sm font-semibold text-slate-900">
                          {selectedActivity.currentParticipants}/{selectedActivity.maxParticipants}
                        </span>
                      </div>
                      <div className="h-2 bg-slate-200 rounded-full overflow-hidden">
                        <div 
                          className="h-full bg-gradient-to-r from-orange-500 to-pink-500 rounded-full transition-all"
                          style={{ width: `${(selectedActivity.currentParticipants / selectedActivity.maxParticipants) * 100}%` }}
                        />
                      </div>
                      {selectedActivity.currentParticipants >= selectedActivity.maxParticipants && (
                        <p className="text-xs text-orange-600 mt-2">名额已满</p>
                      )}
                    </div>
                    {/* 操作按钮 */}
                    <div className="flex gap-2">
                      <Button variant="outline" className="flex-1 gap-2" onClick={handleShareActivity}>
                        <Share2 className="h-4 w-4" />
                        分享
                      </Button>
                      <Button variant="outline" className="flex-1 gap-2">
                        <QrCode className="h-4 w-4" />
                        签到码
                      </Button>
                    </div>
                    <Button className="w-full gap-2 bg-gradient-to-r from-orange-500 to-pink-500 hover:from-orange-600 hover:to-pink-600">
                      <Eye className="h-4 w-4" />
                      查看报名名单
                    </Button>
                  </CardContent>
                </Card>
              </div>
            </div>
          )}

          {/* 报名管理 */}
          {activeTab === 'registrations' && (
            <div className="grid grid-cols-3 gap-6">
              <div className="col-span-2">
                <Card>
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <div>
                        <CardTitle className="text-lg">报名人员列表</CardTitle>
                        <CardDescription>{selectedActivity.title}</CardDescription>
                      </div>
                      <div className="flex items-center gap-2">
                        <Button variant="outline" size="sm" className="gap-1">
                          <FileText className="h-4 w-4" />
                          导出名单
                        </Button>
                        <Button size="sm" className="gap-1">
                          <UserCheck className="h-4 w-4" />
                          批量签到
                        </Button>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="rounded-xl border border-slate-200 overflow-hidden">
                      <table className="w-full">
                        <thead className="bg-slate-50">
                          <tr>
                            <th className="px-4 py-3 text-left text-sm font-medium text-slate-600">姓名</th>
                            <th className="px-4 py-3 text-left text-sm font-medium text-slate-600">联系电话</th>
                            <th className="px-4 py-3 text-left text-sm font-medium text-slate-600">报名时间</th>
                            <th className="px-4 py-3 text-left text-sm font-medium text-slate-600">状态</th>
                            <th className="px-4 py-3 text-left text-sm font-medium text-slate-600">签到</th>
                            <th className="px-4 py-3 text-left text-sm font-medium text-slate-600">操作</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100">
                          {registrations.map((reg) => (
                            <tr key={reg.id} className="hover:bg-slate-50">
                              <td className="px-4 py-3">
                                <div className="flex items-center gap-3">
                                  <div className="h-8 w-8 rounded-full bg-gradient-to-br from-orange-400 to-pink-500 flex items-center justify-center text-white text-sm font-medium">
                                    {reg.name.charAt(0)}
                                  </div>
                                  <span className="font-medium text-slate-900">{reg.name}</span>
                                </div>
                              </td>
                              <td className="px-4 py-3 text-sm text-slate-600">{reg.phone}</td>
                              <td className="px-4 py-3 text-sm text-slate-600">{reg.time}</td>
                              <td className="px-4 py-3">
                                <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                                  reg.status === 'confirmed' 
                                    ? 'bg-emerald-100 text-emerald-700' 
                                    : 'bg-amber-100 text-amber-700'
                                }`}>
                                  {reg.status === 'confirmed' ? '已确认' : '待确认'}
                                </span>
                              </td>
                              <td className="px-4 py-3">
                                {reg.checkedIn ? (
                                  <span className="flex items-center gap-1 text-emerald-600 text-sm">
                                    <CheckCircle className="h-4 w-4" />
                                    已签到
                                  </span>
                                ) : (
                                  <span className="flex items-center gap-1 text-slate-400 text-sm">
                                    <XCircle className="h-4 w-4" />
                                    未签到
                                  </span>
                                )}
                              </td>
                              <td className="px-4 py-3">
                                {!reg.checkedIn && (
                                  <Button 
                                    size="sm" 
                                    variant="outline"
                                    onClick={() => handleCheckIn(reg.name)}
                                  >
                                    签到
                                  </Button>
                                )}
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* 签到统计 */}
              <div className="space-y-4">
                <Card>
                  <CardHeader className="pb-3">
                    <CardTitle className="text-base">签到统计</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="relative h-40 flex items-center justify-center">
                      <svg viewBox="0 0 100 100" className="w-32 h-32 transform -rotate-90">
                        <circle cx="50" cy="50" r="40" fill="none" stroke="#e2e8f0" strokeWidth="12" />
                        <circle 
                          cx="50" cy="50" r="40" fill="none" 
                          stroke="url(#gradient)" strokeWidth="12"
                          strokeDasharray={`${3 / 5 * 251} 251`}
                          strokeLinecap="round"
                        />
                        <defs>
                          <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="0%">
                            <stop offset="0%" stopColor="#f97316" />
                            <stop offset="100%" stopColor="#ec4899" />
                          </linearGradient>
                        </defs>
                      </svg>
                      <div className="absolute text-center">
                        <p className="text-3xl font-bold text-slate-900">60%</p>
                        <p className="text-xs text-slate-500">签到率</p>
                      </div>
                    </div>
                    <div className="grid grid-cols-2 gap-4 mt-4">
                      <div className="text-center p-3 bg-emerald-50 rounded-xl">
                        <p className="text-2xl font-bold text-emerald-600">3</p>
                        <p className="text-xs text-slate-500">已签到</p>
                      </div>
                      <div className="text-center p-3 bg-slate-50 rounded-xl">
                        <p className="text-2xl font-bold text-slate-600">2</p>
                        <p className="text-xs text-slate-500">未签到</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader className="pb-3">
                    <CardTitle className="text-base">快捷操作</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-2">
                    <Button variant="outline" className="w-full justify-start gap-2">
                      <QrCode className="h-4 w-4" />
                      生成签到二维码
                    </Button>
                    <Button variant="outline" className="w-full justify-start gap-2">
                      <Camera className="h-4 w-4" />
                      扫码签到
                    </Button>
                    <Button variant="outline" className="w-full justify-start gap-2">
                      <Megaphone className="h-4 w-4" />
                      发送签到提醒
                    </Button>
                  </CardContent>
                </Card>
              </div>
            </div>
          )}

          {/* 效果分析 */}
          {activeTab === 'analytics' && (
            <div className="grid grid-cols-2 gap-6">
              {/* 活动类型分布 */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg flex items-center gap-2">
                    <PieChart className="h-5 w-5 text-slate-500" />
                    活动类型分布
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center gap-8">
                    <div className="relative w-40 h-40">
                      <svg viewBox="0 0 100 100" className="transform -rotate-90">
                        {[
                          { value: 35, color: '#ec4899' },
                          { value: 25, color: '#10b981' },
                          { value: 20, color: '#f59e0b' },
                          { value: 15, color: '#3b82f6' },
                          { value: 5, color: '#8b5cf6' }
                        ].reduce((acc, item, idx, arr) => {
                          const offset = arr.slice(0, idx).reduce((sum, i) => sum + i.value, 0)
                          acc.push(
                            <circle
                              key={idx}
                              cx="50" cy="50" r="40"
                              fill="none"
                              stroke={item.color}
                              strokeWidth="20"
                              strokeDasharray={`${item.value * 2.51} 251`}
                              strokeDashoffset={-offset * 2.51}
                            />
                          )
                          return acc
                        }, [] as React.ReactNode[])}
                      </svg>
                    </div>
                    <div className="flex-1 space-y-3">
                      {[
                        { name: '文化活动', value: 35, color: 'bg-pink-500' },
                        { name: '公益活动', value: 25, color: 'bg-emerald-500' },
                        { name: '亲子活动', value: 20, color: 'bg-amber-500' },
                        { name: '健康活动', value: 15, color: 'bg-blue-500' },
                        { name: '其他', value: 5, color: 'bg-violet-500' }
                      ].map((item) => (
                        <div key={item.name} className="flex items-center gap-3">
                          <div className={`w-3 h-3 rounded ${item.color}`} />
                          <span className="flex-1 text-sm text-slate-600">{item.name}</span>
                          <span className="text-sm font-semibold text-slate-900">{item.value}%</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* 月度活动趋势 */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg flex items-center gap-2">
                    <BarChart3 className="h-5 w-5 text-slate-500" />
                    月度活动趋势
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="h-48 flex items-end gap-3">
                    {[
                      { month: '8月', count: 5 },
                      { month: '9月', count: 7 },
                      { month: '10月', count: 6 },
                      { month: '11月', count: 9 },
                      { month: '12月', count: 8 },
                      { month: '1月', count: 10 }
                    ].map((item, idx) => (
                      <div key={idx} className="flex-1 flex flex-col items-center gap-2">
                        <span className="text-sm font-semibold text-slate-900">{item.count}</span>
                        <div 
                          className="w-full bg-gradient-to-t from-orange-500 to-pink-400 rounded-t-lg transition-all hover:from-orange-400 hover:to-pink-300"
                          style={{ height: `${item.count * 15}px` }}
                        />
                        <span className="text-xs text-slate-500">{item.month}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* 参与度分析 */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg flex items-center gap-2">
                    <Target className="h-5 w-5 text-slate-500" />
                    参与度分析
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {[
                      { label: '报名转化率', value: 87.5, color: 'from-blue-500 to-indigo-500' },
                      { label: '签到完成率', value: 86.7, color: 'from-emerald-500 to-teal-500' },
                      { label: '活动满意度', value: 92.3, color: 'from-orange-500 to-pink-500' },
                      { label: '复参率', value: 68.4, color: 'from-violet-500 to-purple-500' }
                    ].map((item) => (
                      <div key={item.label}>
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-sm text-slate-600">{item.label}</span>
                          <span className="text-sm font-semibold text-slate-900">{item.value}%</span>
                        </div>
                        <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                          <div 
                            className={`h-full bg-gradient-to-r ${item.color} rounded-full transition-all`}
                            style={{ width: `${item.value}%` }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* 热门活动排行 */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg flex items-center gap-2">
                    <Star className="h-5 w-5 text-slate-500" />
                    热门活动排行
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {[
                      { rank: 1, title: '社区春节联欢晚会', participants: 186, rate: 93 },
                      { rank: 2, title: '健康讲座：冬季养生', participants: 76, rate: 95 },
                      { rank: 3, title: '志愿者服务培训', participants: 45, rate: 93 },
                      { rank: 4, title: '亲子手工DIY', participants: 30, rate: 100 },
                      { rank: 5, title: '社区运动会', participants: 120, rate: 88 }
                    ].map((item) => (
                      <div key={item.rank} className="flex items-center gap-3 p-3 bg-slate-50 rounded-xl hover:bg-slate-100 transition-colors">
                        <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold ${
                          item.rank === 1 ? 'bg-gradient-to-r from-amber-400 to-yellow-500 text-white' :
                          item.rank === 2 ? 'bg-gradient-to-r from-slate-300 to-slate-400 text-slate-700' :
                          item.rank === 3 ? 'bg-gradient-to-r from-orange-400 to-amber-500 text-white' :
                          'bg-slate-200 text-slate-600'
                        }`}>
                          {item.rank}
                        </div>
                        <div className="flex-1">
                          <p className="text-sm font-medium text-slate-900">{item.title}</p>
                          <p className="text-xs text-slate-500">{item.participants}人参与</p>
                        </div>
                        <div className="text-right">
                          <p className="text-sm font-semibold text-emerald-600">{item.rate}%</p>
                          <p className="text-xs text-slate-400">签到率</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          )}
        </div>
      </main>
    </div>
  )
}
