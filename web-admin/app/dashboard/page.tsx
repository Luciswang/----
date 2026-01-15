'use client'

import * as React from "react"
import { 
  Users, 
  FileText, 
  AlertTriangle, 
  CheckCircle,
  TrendingUp,
  TrendingDown,
  MapPin,
  Clock,
  Activity,
  Shield,
  Star,
  Zap,
  Eye,
  BarChart3,
  PieChart,
  Target,
  Layers,
  Bell,
  Wifi,
  RefreshCw
} from "lucide-react"

// 实时数据模拟
const useRealtimeData = () => {
  const [data, setData] = React.useState({
    totalResidents: 28563,
    onlineWorkers: 28,
    todayOrders: 156,
    pendingAlerts: 7,
    avgScore: 823,
    completionRate: 94.2,
    activeEvents: 12
  })

  React.useEffect(() => {
    const interval = setInterval(() => {
      setData(prev => ({
        ...prev,
        todayOrders: prev.todayOrders + Math.floor(Math.random() * 3),
        onlineWorkers: 25 + Math.floor(Math.random() * 8),
        completionRate: 92 + Math.random() * 6
      }))
    }, 5000)
    return () => clearInterval(interval)
  }, [])

  return data
}

// 网格区域数据
const gridAreas = [
  { id: 'A', name: '幸福街道A区', residents: 4526, issues: 3, score: 856 },
  { id: 'B', name: '幸福街道B区', residents: 5234, issues: 5, score: 812 },
  { id: 'C', name: '和谐路C区', residents: 3892, issues: 2, score: 891 },
  { id: 'D', name: '和谐路D区', residents: 4123, issues: 1, score: 923 },
  { id: 'E', name: '建设大道E区', residents: 5678, issues: 4, score: 834 },
  { id: 'F', name: '建设大道F区', residents: 5110, issues: 2, score: 867 }
]

// 工单趋势数据
const orderTrend = [
  { time: '00:00', value: 12 },
  { time: '04:00', value: 8 },
  { time: '08:00', value: 45 },
  { time: '12:00', value: 78 },
  { time: '16:00', value: 92 },
  { time: '20:00', value: 56 },
  { time: '24:00', value: 23 }
]

// 工单分类数据
const orderCategories = [
  { name: '安全隐患', value: 35, color: '#ef4444' },
  { name: '设施维修', value: 28, color: '#f59e0b' },
  { name: '居民投诉', value: 18, color: '#8b5cf6' },
  { name: '民生服务', value: 12, color: '#3b82f6' },
  { name: '其他', value: 7, color: '#6b7280' }
]

// 实时事件
const liveEvents = [
  { id: 1, type: 'order', content: 'A区-01 新增工单：路灯故障', time: '刚刚', icon: FileText },
  { id: 2, type: 'alert', content: 'B区-03 发现安全隐患', time: '2分钟前', icon: AlertTriangle },
  { id: 3, type: 'complete', content: 'C区-02 工单已完成', time: '5分钟前', icon: CheckCircle },
  { id: 4, type: 'patrol', content: '网格员张三完成巡查', time: '8分钟前', icon: MapPin },
  { id: 5, type: 'score', content: '李四信用分+20', time: '12分钟前', icon: Star }
]

// 网格员排行
const workerRanking = [
  { rank: 1, name: '王明华', tasks: 28, rate: 98 },
  { rank: 2, name: '张建国', tasks: 25, rate: 96 },
  { rank: 3, name: '李晓红', tasks: 23, rate: 95 },
  { rank: 4, name: '陈伟明', tasks: 21, rate: 94 },
  { rank: 5, name: '刘德华', tasks: 19, rate: 92 }
]

export default function DashboardPage() {
  const realtimeData = useRealtimeData()
  const [currentTime, setCurrentTime] = React.useState(new Date())
  const [selectedArea, setSelectedArea] = React.useState<string | null>(null)

  React.useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000)
    return () => clearInterval(timer)
  }, [])

  const maxTrend = Math.max(...orderTrend.map(d => d.value))

  return (
    <div className="min-h-screen text-white overflow-hidden" style={{ backgroundColor: '#0a0e27' }}>
      {/* 背景网格效果 */}
      <div className="fixed inset-0 opacity-10">
        <div className="absolute inset-0" style={{
          backgroundImage: `
            linear-gradient(rgba(59, 130, 246, 0.1) 1px, transparent 1px),
            linear-gradient(90deg, rgba(59, 130, 246, 0.1) 1px, transparent 1px)
          `,
          backgroundSize: '50px 50px'
        }} />
      </div>

      {/* 顶部标题栏 */}
      <header className="relative z-10 px-8 py-4 border-b border-blue-500/20">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="h-12 w-12 rounded-xl bg-gradient-to-br from-blue-500 to-cyan-400 flex items-center justify-center shadow-lg shadow-blue-500/30">
              <Shield className="h-7 w-7" />
            </div>
            <div>
              <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-400 via-cyan-400 to-blue-400 bg-clip-text text-transparent">
                信用社区智慧管理平台
              </h1>
              <p className="text-sm text-blue-300/60">Credit Community Intelligent Management Platform</p>
            </div>
          </div>
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-2 text-emerald-400">
              <Wifi className="h-4 w-4 animate-pulse" />
              <span className="text-sm">实时在线</span>
            </div>
            <div className="flex items-center gap-2 text-blue-300">
              <Clock className="h-5 w-5" />
              <span className="text-xl font-mono tracking-wider">
                {currentTime.toLocaleTimeString('zh-CN', { hour12: false })}
              </span>
            </div>
            <div className="text-blue-300/60 text-sm">
              {currentTime.toLocaleDateString('zh-CN', { year: 'numeric', month: 'long', day: 'numeric', weekday: 'long' })}
            </div>
          </div>
        </div>
      </header>

      <main className="relative z-10 p-6 grid grid-cols-12 gap-4 h-[calc(100vh-88px)]">
        {/* 左侧面板 */}
        <div className="col-span-3 space-y-4">
          {/* 核心指标 */}
          <div className="bg-gradient-to-br from-blue-900/40 to-blue-950/40 rounded-2xl p-5 border border-blue-500/20 backdrop-blur-sm">
            <h3 className="text-sm font-medium text-blue-300 mb-4 flex items-center gap-2">
              <Activity className="h-4 w-4" />
              核心指标
            </h3>
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-blue-950/50 rounded-xl p-4">
                <div className="flex items-center gap-2 text-blue-400 mb-2">
                  <Users className="h-4 w-4" />
                  <span className="text-xs">居民总数</span>
                </div>
                <p className="text-2xl font-bold text-white">{realtimeData.totalResidents.toLocaleString()}</p>
              </div>
              <div className="bg-blue-950/50 rounded-xl p-4">
                <div className="flex items-center gap-2 text-emerald-400 mb-2">
                  <Zap className="h-4 w-4" />
                  <span className="text-xs">在线网格员</span>
                </div>
                <p className="text-2xl font-bold text-emerald-400">{realtimeData.onlineWorkers}</p>
              </div>
              <div className="bg-blue-950/50 rounded-xl p-4">
                <div className="flex items-center gap-2 text-amber-400 mb-2">
                  <FileText className="h-4 w-4" />
                  <span className="text-xs">今日工单</span>
                </div>
                <p className="text-2xl font-bold text-amber-400">{realtimeData.todayOrders}</p>
              </div>
              <div className="bg-blue-950/50 rounded-xl p-4">
                <div className="flex items-center gap-2 text-red-400 mb-2">
                  <AlertTriangle className="h-4 w-4" />
                  <span className="text-xs">待处理预警</span>
                </div>
                <p className="text-2xl font-bold text-red-400">{realtimeData.pendingAlerts}</p>
              </div>
            </div>
          </div>

          {/* 信用分布 */}
          <div className="bg-gradient-to-br from-blue-900/40 to-blue-950/40 rounded-2xl p-5 border border-blue-500/20 backdrop-blur-sm">
            <h3 className="text-sm font-medium text-blue-300 mb-4 flex items-center gap-2">
              <Star className="h-4 w-4" />
              信用等级分布
            </h3>
            <div className="space-y-3">
              {[
                { level: 'AAA', count: 156, percent: 5.5, color: 'from-amber-400 to-yellow-500' },
                { level: 'AA', count: 423, percent: 14.8, color: 'from-emerald-400 to-green-500' },
                { level: 'A', count: 892, percent: 31.2, color: 'from-blue-400 to-blue-500' },
                { level: 'B', count: 654, percent: 22.9, color: 'from-slate-400 to-slate-500' },
                { level: 'C', count: 187, percent: 6.5, color: 'from-orange-400 to-orange-500' },
                { level: 'D', count: 32, percent: 1.1, color: 'from-red-400 to-red-500' }
              ].map((item) => (
                <div key={item.level} className="flex items-center gap-3">
                  <div className={`w-10 h-6 rounded bg-gradient-to-r ${item.color} flex items-center justify-center text-xs font-bold text-white`}>
                    {item.level}
                  </div>
                  <div className="flex-1">
                    <div className="h-2 bg-blue-950 rounded-full overflow-hidden">
                      <div 
                        className={`h-full bg-gradient-to-r ${item.color} rounded-full transition-all duration-1000`}
                        style={{ width: `${item.percent * 3}%` }}
                      />
                    </div>
                  </div>
                  <span className="text-xs text-blue-300 w-16 text-right">{item.count}人</span>
                </div>
              ))}
            </div>
          </div>

          {/* 网格员排行 */}
          <div className="bg-gradient-to-br from-blue-900/40 to-blue-950/40 rounded-2xl p-5 border border-blue-500/20 backdrop-blur-sm flex-1">
            <h3 className="text-sm font-medium text-blue-300 mb-4 flex items-center gap-2">
              <Target className="h-4 w-4" />
              网格员效能排行
            </h3>
            <div className="space-y-3">
              {workerRanking.map((worker) => (
                <div key={worker.rank} className="flex items-center gap-3 p-2 rounded-lg hover:bg-blue-800/30 transition-colors">
                  <div className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold ${
                    worker.rank === 1 ? 'bg-gradient-to-r from-amber-400 to-yellow-500 text-white' :
                    worker.rank === 2 ? 'bg-gradient-to-r from-slate-300 to-slate-400 text-slate-800' :
                    worker.rank === 3 ? 'bg-gradient-to-r from-orange-400 to-amber-500 text-white' :
                    'bg-blue-800 text-blue-300'
                  }`}>
                    {worker.rank}
                  </div>
                  <span className="flex-1 text-sm">{worker.name}</span>
                  <span className="text-xs text-blue-400">{worker.tasks}单</span>
                  <span className="text-xs text-emerald-400">{worker.rate}%</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* 中央地图区域 */}
        <div className="col-span-6 space-y-4">
          {/* 大指标 */}
          <div className="grid grid-cols-3 gap-4">
            <div className="bg-gradient-to-br from-blue-600/30 to-cyan-600/20 rounded-2xl p-5 border border-blue-400/30 backdrop-blur-sm relative overflow-hidden">
              <div className="absolute top-0 right-0 w-24 h-24 bg-blue-400/10 rounded-full -translate-y-1/2 translate-x-1/2" />
              <p className="text-blue-300 text-sm mb-1">社区平均信用分</p>
              <p className="text-4xl font-bold text-white">{realtimeData.avgScore}</p>
              <div className="flex items-center gap-1 mt-2 text-emerald-400 text-xs">
                <TrendingUp className="h-3 w-3" />
                较上月 +2.3%
              </div>
            </div>
            <div className="bg-gradient-to-br from-emerald-600/30 to-teal-600/20 rounded-2xl p-5 border border-emerald-400/30 backdrop-blur-sm relative overflow-hidden">
              <div className="absolute top-0 right-0 w-24 h-24 bg-emerald-400/10 rounded-full -translate-y-1/2 translate-x-1/2" />
              <p className="text-emerald-300 text-sm mb-1">工单完成率</p>
              <p className="text-4xl font-bold text-white">{realtimeData.completionRate.toFixed(1)}%</p>
              <div className="flex items-center gap-1 mt-2 text-emerald-400 text-xs">
                <TrendingUp className="h-3 w-3" />
                较昨日 +1.8%
              </div>
            </div>
            <div className="bg-gradient-to-br from-violet-600/30 to-purple-600/20 rounded-2xl p-5 border border-violet-400/30 backdrop-blur-sm relative overflow-hidden">
              <div className="absolute top-0 right-0 w-24 h-24 bg-violet-400/10 rounded-full -translate-y-1/2 translate-x-1/2" />
              <p className="text-violet-300 text-sm mb-1">活跃事件</p>
              <p className="text-4xl font-bold text-white">{realtimeData.activeEvents}</p>
              <div className="flex items-center gap-1 mt-2 text-amber-400 text-xs">
                <Activity className="h-3 w-3 animate-pulse" />
                实时监控中
              </div>
            </div>
          </div>

          {/* 社区地图 */}
          <div className="bg-gradient-to-br from-blue-900/40 to-blue-950/40 rounded-2xl p-5 border border-blue-500/20 backdrop-blur-sm flex-1">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-sm font-medium text-blue-300 flex items-center gap-2">
                <MapPin className="h-4 w-4" />
                社区网格分布图
              </h3>
              <div className="flex items-center gap-4 text-xs">
                <span className="flex items-center gap-1"><span className="w-3 h-3 rounded bg-emerald-500" /> 正常</span>
                <span className="flex items-center gap-1"><span className="w-3 h-3 rounded bg-amber-500" /> 关注</span>
                <span className="flex items-center gap-1"><span className="w-3 h-3 rounded bg-red-500" /> 预警</span>
              </div>
            </div>
            <div className="relative h-[320px] bg-blue-950/50 rounded-xl overflow-hidden">
              {/* 模拟地图网格 */}
              <div className="absolute inset-0 grid grid-cols-3 grid-rows-2 gap-2 p-3">
                {gridAreas.map((area) => (
                  <div 
                    key={area.id}
                    onClick={() => setSelectedArea(selectedArea === area.id ? null : area.id)}
                    className={`relative rounded-xl cursor-pointer transition-all duration-300 ${
                      selectedArea === area.id ? 'ring-2 ring-cyan-400 scale-[1.02]' : ''
                    } ${
                      area.issues >= 4 ? 'bg-gradient-to-br from-red-900/50 to-red-950/50 border border-red-500/30' :
                      area.issues >= 2 ? 'bg-gradient-to-br from-amber-900/50 to-amber-950/50 border border-amber-500/30' :
                      'bg-gradient-to-br from-emerald-900/50 to-emerald-950/50 border border-emerald-500/30'
                    }`}
                  >
                    <div className="absolute inset-0 p-3 flex flex-col justify-between">
                      <div>
                        <div className="flex items-center justify-between">
                          <span className="text-lg font-bold text-white">{area.id}区</span>
                          <span className={`px-2 py-0.5 rounded text-xs font-medium ${
                            area.issues >= 4 ? 'bg-red-500/20 text-red-400' :
                            area.issues >= 2 ? 'bg-amber-500/20 text-amber-400' :
                            'bg-emerald-500/20 text-emerald-400'
                          }`}>
                            {area.issues}件
                          </span>
                        </div>
                        <p className="text-xs text-blue-300/60 mt-1">{area.name}</p>
                      </div>
                      <div className="space-y-1">
                        <div className="flex items-center justify-between text-xs">
                          <span className="text-blue-400">居民</span>
                          <span className="text-white">{area.residents.toLocaleString()}</span>
                        </div>
                        <div className="flex items-center justify-between text-xs">
                          <span className="text-blue-400">信用分</span>
                          <span className={area.score >= 850 ? 'text-emerald-400' : area.score >= 800 ? 'text-amber-400' : 'text-red-400'}>
                            {area.score}
                          </span>
                        </div>
                      </div>
                    </div>
                    {/* 动态脉冲效果 */}
                    {area.issues >= 4 && (
                      <div className="absolute top-3 right-3 w-2 h-2 rounded-full bg-red-500 animate-ping" />
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* 工单趋势 */}
          <div className="bg-gradient-to-br from-blue-900/40 to-blue-950/40 rounded-2xl p-5 border border-blue-500/20 backdrop-blur-sm">
            <h3 className="text-sm font-medium text-blue-300 mb-4 flex items-center gap-2">
              <BarChart3 className="h-4 w-4" />
              今日工单趋势
            </h3>
            <div className="h-24 flex items-end gap-2">
              {orderTrend.map((item, idx) => (
                <div key={idx} className="flex-1 flex flex-col items-center gap-1">
                  <div 
                    className="w-full bg-gradient-to-t from-blue-500 to-cyan-400 rounded-t transition-all duration-500 hover:from-blue-400 hover:to-cyan-300"
                    style={{ height: `${(item.value / maxTrend) * 100}%` }}
                  />
                  <span className="text-xs text-blue-400">{item.time}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* 右侧面板 */}
        <div className="col-span-3 space-y-4">
          {/* 工单分类 */}
          <div className="bg-gradient-to-br from-blue-900/40 to-blue-950/40 rounded-2xl p-5 border border-blue-500/20 backdrop-blur-sm">
            <h3 className="text-sm font-medium text-blue-300 mb-4 flex items-center gap-2">
              <PieChart className="h-4 w-4" />
              工单类型分布
            </h3>
            <div className="flex items-center gap-6">
              {/* 饼图 */}
              <div className="relative w-28 h-28">
                <svg viewBox="0 0 100 100" className="transform -rotate-90">
                  {orderCategories.reduce((acc, cat, idx) => {
                    const offset = orderCategories.slice(0, idx).reduce((sum, c) => sum + c.value, 0)
                    acc.push(
                      <circle
                        key={cat.name}
                        cx="50"
                        cy="50"
                        r="40"
                        fill="none"
                        stroke={cat.color}
                        strokeWidth="20"
                        strokeDasharray={`${cat.value * 2.51} ${251 - cat.value * 2.51}`}
                        strokeDashoffset={-offset * 2.51}
                        className="transition-all duration-500"
                      />
                    )
                    return acc
                  }, [] as React.ReactNode[])}
                </svg>
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center">
                    <p className="text-xl font-bold">{realtimeData.todayOrders}</p>
                    <p className="text-xs text-blue-400">总计</p>
                  </div>
                </div>
              </div>
              {/* 图例 */}
              <div className="flex-1 space-y-2">
                {orderCategories.map((cat) => (
                  <div key={cat.name} className="flex items-center gap-2 text-xs">
                    <div className="w-3 h-3 rounded" style={{ backgroundColor: cat.color }} />
                    <span className="flex-1 text-blue-300">{cat.name}</span>
                    <span className="text-white font-medium">{cat.value}%</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* 实时动态 */}
          <div className="bg-gradient-to-br from-blue-900/40 to-blue-950/40 rounded-2xl p-5 border border-blue-500/20 backdrop-blur-sm flex-1">
            <h3 className="text-sm font-medium text-blue-300 mb-4 flex items-center gap-2">
              <Bell className="h-4 w-4" />
              实时动态
              <span className="ml-auto flex items-center gap-1 text-emerald-400">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                <span className="text-xs">Live</span>
              </span>
            </h3>
            <div className="space-y-3 max-h-[280px] overflow-y-auto scrollbar-thin scrollbar-thumb-blue-800 scrollbar-track-transparent">
              {liveEvents.map((event, idx) => (
                <div 
                  key={event.id} 
                  className={`flex items-start gap-3 p-3 rounded-lg transition-all ${
                    idx === 0 ? 'bg-blue-800/40 animate-pulse-slow' : 'bg-blue-950/30 hover:bg-blue-800/30'
                  }`}
                >
                  <div className={`p-2 rounded-lg ${
                    event.type === 'alert' ? 'bg-red-500/20 text-red-400' :
                    event.type === 'complete' ? 'bg-emerald-500/20 text-emerald-400' :
                    event.type === 'order' ? 'bg-amber-500/20 text-amber-400' :
                    event.type === 'score' ? 'bg-purple-500/20 text-purple-400' :
                    'bg-blue-500/20 text-blue-400'
                  }`}>
                    <event.icon className="h-4 w-4" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm text-white truncate">{event.content}</p>
                    <p className="text-xs text-blue-400 mt-0.5">{event.time}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* 预警信息 */}
          <div className="bg-gradient-to-br from-red-900/30 to-red-950/30 rounded-2xl p-5 border border-red-500/30 backdrop-blur-sm">
            <h3 className="text-sm font-medium text-red-300 mb-4 flex items-center gap-2">
              <AlertTriangle className="h-4 w-4" />
              预警信息
              <span className="ml-auto px-2 py-0.5 bg-red-500/20 text-red-400 rounded text-xs font-bold">
                {realtimeData.pendingAlerts}
              </span>
            </h3>
            <div className="space-y-2">
              {[
                { area: 'B区-03', type: '消防隐患', level: '高' },
                { area: 'E区-01', type: '设施损坏', level: '中' },
                { area: 'A区-02', type: '环境问题', level: '低' }
              ].map((alert, idx) => (
                <div key={idx} className="flex items-center gap-3 p-2 bg-red-950/30 rounded-lg">
                  <div className={`w-2 h-2 rounded-full ${
                    alert.level === '高' ? 'bg-red-500 animate-pulse' :
                    alert.level === '中' ? 'bg-amber-500' : 'bg-yellow-500'
                  }`} />
                  <span className="text-xs text-red-300">{alert.area}</span>
                  <span className="text-xs text-white flex-1">{alert.type}</span>
                  <span className={`text-xs px-2 py-0.5 rounded ${
                    alert.level === '高' ? 'bg-red-500/30 text-red-400' :
                    alert.level === '中' ? 'bg-amber-500/30 text-amber-400' :
                    'bg-yellow-500/30 text-yellow-400'
                  }`}>
                    {alert.level}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </main>

      {/* 底部状态栏 */}
      <footer className="fixed bottom-0 left-0 right-0 z-10 px-8 py-3 bg-blue-950/80 border-t border-blue-500/20 backdrop-blur-sm">
        <div className="flex items-center justify-between text-xs">
          <div className="flex items-center gap-6 text-blue-400">
            <span>系统版本: v2.1.0</span>
            <span className="flex items-center gap-1">
              <RefreshCw className="h-3 w-3 animate-spin" />
              数据更新中
            </span>
          </div>
          <div className="flex items-center gap-6 text-blue-300">
            <span>服务器状态: <span className="text-emerald-400">正常</span></span>
            <span>数据延迟: <span className="text-emerald-400">&lt;100ms</span></span>
            <span>CPU: <span className="text-emerald-400">23%</span></span>
            <span>内存: <span className="text-amber-400">68%</span></span>
          </div>
        </div>
      </footer>
    </div>
  )
}
