'use client'

import * as React from "react"
import { Sidebar } from "@/components/sidebar"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { 
  Trophy,
  Star,
  Medal,
  Crown,
  TrendingUp,
  TrendingDown,
  AlertTriangle,
  Shield,
  Award,
  Heart,
  Users,
  Calendar,
  ChevronRight,
  Search,
  Filter,
  Eye,
  Ban,
  CheckCircle,
  XCircle,
  Clock,
  FileText,
  Sparkles
} from "lucide-react"
import { useToast } from "@/components/ui/toast"

// 红榜数据 - 优秀居民
const honorList = [
  {
    id: 1,
    name: "王建国",
    avatar: "王",
    score: 985,
    level: "AAA",
    rank: 1,
    reason: "见义勇为，协助社区抓获小偷",
    date: "2026-01-10",
    category: "遵纪守法",
    achievements: ["志愿先锋", "文明标兵", "社区之星"],
    trend: "+15"
  },
  {
    id: 2,
    name: "李梅花",
    avatar: "李",
    score: 972,
    level: "AAA",
    rank: 2,
    reason: "连续5年参与社区志愿服务",
    date: "2026-01-08",
    category: "社区贡献",
    achievements: ["志愿先锋", "爱心使者"],
    trend: "+20"
  },
  {
    id: 3,
    name: "张志强",
    avatar: "张",
    score: 968,
    level: "AAA",
    rank: 3,
    reason: "主动调解邻里纠纷10余起",
    date: "2026-01-05",
    category: "邻里和谐",
    achievements: ["和谐使者", "调解能手"],
    trend: "+12"
  },
  {
    id: 4,
    name: "刘晓燕",
    avatar: "刘",
    score: 956,
    level: "AAA",
    rank: 4,
    reason: "带头参与垃圾分类宣传",
    date: "2026-01-03",
    category: "环境卫生",
    achievements: ["环保卫士"],
    trend: "+8"
  },
  {
    id: 5,
    name: "陈伟明",
    avatar: "陈",
    score: 948,
    level: "AA",
    rank: 5,
    reason: "及时发现并上报消防隐患",
    date: "2026-01-02",
    category: "安全意识",
    achievements: ["安全卫士"],
    trend: "+15"
  }
]

// 黑榜数据 - 失信名单
const blackList = [
  {
    id: 1,
    name: "赵**",
    idMask: "3201***1234",
    score: 520,
    level: "D",
    reason: "多次违规占用消防通道，拒不整改",
    date: "2026-01-12",
    category: "安全意识",
    penalty: "限制参与社区活动",
    status: "公示中",
    duration: "90天"
  },
  {
    id: 2,
    name: "钱**",
    idMask: "3201***5678",
    score: 485,
    level: "D",
    reason: "恶意拖欠物业费超过2年",
    date: "2026-01-10",
    category: "社区贡献",
    penalty: "暂停部分社区服务",
    status: "公示中",
    duration: "180天"
  },
  {
    id: 3,
    name: "孙**",
    idMask: "3201***9012",
    score: 560,
    level: "C",
    reason: "多次噪音扰民，影响邻居正常生活",
    date: "2026-01-08",
    category: "邻里和谐",
    penalty: "书面警告",
    status: "整改中",
    duration: "60天"
  }
]

// 统计数据
const stats = {
  totalHonor: 156,
  totalBlack: 32,
  monthHonor: 12,
  monthBlack: 3,
  avgScore: 823,
  scoreUp: 2.3
}

export default function HonorPage() {
  const { addToast } = useToast()
  const [activeTab, setActiveTab] = React.useState<'honor' | 'black'>('honor')
  const [selectedItem, setSelectedItem] = React.useState<any>(null)

  const handleViewDetail = (item: any) => {
    setSelectedItem(item)
    addToast({
      type: "info",
      title: "查看详情",
      message: `正在查看 ${item.name} 的详细信息`,
    })
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-amber-50/20 to-orange-50/10">
      <Sidebar />
      
      <main className="ml-64 min-h-screen">
        {/* Header */}
        <header className="sticky top-0 z-40 bg-white/80 backdrop-blur-md border-b border-slate-200/60">
          <div className="px-8 py-5">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-2xl font-bold text-slate-900">红黑榜公示</h1>
                <p className="text-sm text-slate-500 mt-1">展示社区信用模范与失信名单，弘扬诚信正能量</p>
              </div>
              <div className="flex items-center gap-3">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                  <input 
                    type="text"
                    placeholder="搜索姓名..."
                    className="pl-10 pr-4 py-2 rounded-lg border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary w-64"
                  />
                </div>
                <Button variant="outline" className="gap-2">
                  <Filter className="h-4 w-4" />
                  筛选
                </Button>
              </div>
            </div>
          </div>
        </header>

        <div className="p-8">
          {/* 统计卡片 */}
          <div className="grid grid-cols-4 gap-6 mb-8">
            <Card className="bg-gradient-to-br from-amber-400 to-orange-500 text-white border-0 shadow-lg shadow-amber-500/20 overflow-hidden relative">
              <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2" />
              <CardContent className="p-6 relative">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-amber-100 text-sm">红榜人数</p>
                    <p className="text-3xl font-bold mt-1">{stats.totalHonor}</p>
                    <p className="text-amber-200 text-xs mt-1 flex items-center gap-1">
                      <TrendingUp className="h-3 w-3" />
                      本月新增 {stats.monthHonor} 人
                    </p>
                  </div>
                  <div className="h-14 w-14 rounded-2xl bg-white/20 flex items-center justify-center">
                    <Trophy className="h-7 w-7" />
                  </div>
                </div>
              </CardContent>
            </Card>
            
            <Card className="bg-gradient-to-br from-slate-700 to-slate-900 text-white border-0 shadow-lg shadow-slate-500/20 overflow-hidden relative">
              <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/2" />
              <CardContent className="p-6 relative">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-slate-300 text-sm">黑榜人数</p>
                    <p className="text-3xl font-bold mt-1">{stats.totalBlack}</p>
                    <p className="text-slate-400 text-xs mt-1 flex items-center gap-1">
                      <TrendingDown className="h-3 w-3" />
                      本月新增 {stats.monthBlack} 人
                    </p>
                  </div>
                  <div className="h-14 w-14 rounded-2xl bg-white/10 flex items-center justify-center">
                    <Ban className="h-7 w-7" />
                  </div>
                </div>
              </CardContent>
            </Card>
            
            <Card className="bg-gradient-to-br from-emerald-500 to-teal-600 text-white border-0 shadow-lg shadow-emerald-500/20 overflow-hidden relative">
              <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2" />
              <CardContent className="p-6 relative">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-emerald-100 text-sm">社区平均分</p>
                    <p className="text-3xl font-bold mt-1">{stats.avgScore}</p>
                    <p className="text-emerald-200 text-xs mt-1 flex items-center gap-1">
                      <TrendingUp className="h-3 w-3" />
                      较上月 +{stats.scoreUp}%
                    </p>
                  </div>
                  <div className="h-14 w-14 rounded-2xl bg-white/20 flex items-center justify-center">
                    <Star className="h-7 w-7" />
                  </div>
                </div>
              </CardContent>
            </Card>
            
            <Card className="bg-gradient-to-br from-blue-500 to-indigo-600 text-white border-0 shadow-lg shadow-blue-500/20 overflow-hidden relative">
              <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2" />
              <CardContent className="p-6 relative">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-blue-100 text-sm">信用修复</p>
                    <p className="text-3xl font-bold mt-1">8</p>
                    <p className="text-blue-200 text-xs mt-1 flex items-center gap-1">
                      <CheckCircle className="h-3 w-3" />
                      本月修复成功
                    </p>
                  </div>
                  <div className="h-14 w-14 rounded-2xl bg-white/20 flex items-center justify-center">
                    <Shield className="h-7 w-7" />
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* 标签页切换 */}
          <div className="flex items-center gap-2 mb-6">
            <Button 
              variant={activeTab === 'honor' ? 'default' : 'outline'}
              onClick={() => setActiveTab('honor')}
              className={`gap-2 ${activeTab === 'honor' ? 'bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600' : ''}`}
            >
              <Trophy className="h-4 w-4" />
              红榜公示
            </Button>
            <Button 
              variant={activeTab === 'black' ? 'default' : 'outline'}
              onClick={() => setActiveTab('black')}
              className={`gap-2 ${activeTab === 'black' ? 'bg-gradient-to-r from-slate-700 to-slate-900 hover:from-slate-800 hover:to-slate-950' : ''}`}
            >
              <AlertTriangle className="h-4 w-4" />
              黑榜公示
            </Button>
          </div>

          {/* 红榜内容 */}
          {activeTab === 'honor' && (
            <div className="grid grid-cols-3 gap-6">
              {/* 荣誉榜单 */}
              <div className="col-span-2 space-y-4">
                {/* 前三名特殊展示 */}
                <div className="grid grid-cols-3 gap-4 mb-6">
                  {honorList.slice(0, 3).map((item, idx) => (
                    <Card 
                      key={item.id} 
                      className={`relative overflow-hidden border-0 ${
                        idx === 0 ? 'bg-gradient-to-br from-amber-50 to-orange-100 ring-2 ring-amber-400' :
                        idx === 1 ? 'bg-gradient-to-br from-slate-50 to-slate-100 ring-2 ring-slate-300' :
                        'bg-gradient-to-br from-orange-50 to-amber-100 ring-2 ring-orange-300'
                      }`}
                    >
                      <div className={`absolute top-0 right-0 ${
                        idx === 0 ? 'text-amber-400' : idx === 1 ? 'text-slate-400' : 'text-orange-400'
                      }`}>
                        {idx === 0 ? <Crown className="h-16 w-16 opacity-20" /> :
                         idx === 1 ? <Medal className="h-14 w-14 opacity-20" /> :
                         <Award className="h-14 w-14 opacity-20" />}
                      </div>
                      <CardContent className="p-6 text-center relative">
                        <div className={`inline-flex items-center justify-center h-16 w-16 rounded-full text-white text-2xl font-bold mb-4 shadow-lg ${
                          idx === 0 ? 'bg-gradient-to-br from-amber-400 to-orange-500' :
                          idx === 1 ? 'bg-gradient-to-br from-slate-400 to-slate-500' :
                          'bg-gradient-to-br from-orange-400 to-amber-500'
                        }`}>
                          {item.avatar}
                        </div>
                        <div className={`absolute top-4 left-4 h-8 w-8 rounded-full flex items-center justify-center text-white text-sm font-bold ${
                          idx === 0 ? 'bg-amber-500' : idx === 1 ? 'bg-slate-500' : 'bg-orange-500'
                        }`}>
                          {item.rank}
                        </div>
                        <h3 className="text-lg font-bold text-slate-900">{item.name}</h3>
                        <div className="flex items-center justify-center gap-2 mt-2">
                          <span className="text-2xl font-bold text-amber-600">{item.score}</span>
                          <span className={`px-2 py-0.5 rounded-full text-xs font-semibold ${
                            item.level === 'AAA' ? 'bg-amber-100 text-amber-700' : 'bg-emerald-100 text-emerald-700'
                          }`}>
                            {item.level}
                          </span>
                        </div>
                        <p className="text-sm text-slate-500 mt-3 line-clamp-2">{item.reason}</p>
                        <div className="flex flex-wrap justify-center gap-1 mt-3">
                          {item.achievements.slice(0, 2).map((ach, i) => (
                            <span key={i} className="px-2 py-1 bg-white/80 rounded-full text-xs text-amber-600">
                              <Sparkles className="h-3 w-3 inline mr-1" />
                              {ach}
                            </span>
                          ))}
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>

                {/* 其他榜单 */}
                <Card>
                  <CardHeader className="pb-3">
                    <CardTitle className="text-lg flex items-center gap-2">
                      <Trophy className="h-5 w-5 text-amber-500" />
                      信用模范榜
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    {honorList.slice(3).map((item) => (
                      <div 
                        key={item.id}
                        className="flex items-center gap-4 p-4 bg-gradient-to-r from-amber-50 to-orange-50 rounded-xl hover:shadow-md transition-shadow cursor-pointer"
                        onClick={() => handleViewDetail(item)}
                      >
                        <div className="h-10 w-10 rounded-full bg-slate-200 flex items-center justify-center text-slate-600 font-semibold">
                          {item.rank}
                        </div>
                        <div className="h-12 w-12 rounded-full bg-gradient-to-br from-amber-400 to-orange-500 flex items-center justify-center text-white font-bold">
                          {item.avatar}
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center gap-2">
                            <h4 className="font-semibold text-slate-900">{item.name}</h4>
                            <span className={`px-2 py-0.5 rounded-full text-xs font-semibold ${
                              item.level === 'AAA' ? 'bg-amber-100 text-amber-700' : 'bg-emerald-100 text-emerald-700'
                            }`}>
                              {item.level}
                            </span>
                            <span className="text-xs text-emerald-600 font-medium">{item.trend}</span>
                          </div>
                          <p className="text-sm text-slate-500 mt-1">{item.reason}</p>
                        </div>
                        <div className="text-right">
                          <p className="text-xl font-bold text-amber-600">{item.score}</p>
                          <p className="text-xs text-slate-400">{item.date}</p>
                        </div>
                        <ChevronRight className="h-5 w-5 text-slate-300" />
                      </div>
                    ))}
                  </CardContent>
                </Card>
              </div>

              {/* 侧边栏 */}
              <div className="space-y-4">
                {/* 公示说明 */}
                <Card className="bg-gradient-to-br from-amber-50 to-orange-50 border-amber-200">
                  <CardHeader className="pb-3">
                    <CardTitle className="text-base flex items-center gap-2 text-amber-700">
                      <FileText className="h-5 w-5" />
                      红榜公示说明
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3 text-sm text-amber-800">
                    <p>• 信用评分达到950分以上</p>
                    <p>• 有突出贡献或表现的居民</p>
                    <p>• 经社区审核后公示30天</p>
                    <p>• 享受社区优先服务权益</p>
                  </CardContent>
                </Card>

                {/* 分类统计 */}
                <Card>
                  <CardHeader className="pb-3">
                    <CardTitle className="text-base">红榜分类统计</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    {[
                      { name: "遵纪守法", count: 45, color: "bg-blue-500" },
                      { name: "社区贡献", count: 38, color: "bg-emerald-500" },
                      { name: "环境卫生", count: 32, color: "bg-green-500" },
                      { name: "邻里和谐", count: 28, color: "bg-pink-500" },
                      { name: "安全意识", count: 13, color: "bg-amber-500" }
                    ].map((cat) => (
                      <div key={cat.name} className="flex items-center gap-3">
                        <div className={`w-3 h-3 rounded-full ${cat.color}`} />
                        <span className="flex-1 text-sm text-slate-600">{cat.name}</span>
                        <span className="text-sm font-semibold text-slate-900">{cat.count}人</span>
                      </div>
                    ))}
                  </CardContent>
                </Card>

                {/* 权益说明 */}
                <Card>
                  <CardHeader className="pb-3">
                    <CardTitle className="text-base flex items-center gap-2">
                      <Award className="h-5 w-5 text-amber-500" />
                      红榜权益
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-2">
                    {[
                      "优先办理社区事务",
                      "免费参与社区活动",
                      "积分奖励 +500",
                      "荣誉证书颁发",
                      "社区服务绿色通道"
                    ].map((benefit, idx) => (
                      <div key={idx} className="flex items-center gap-2 text-sm">
                        <CheckCircle className="h-4 w-4 text-emerald-500" />
                        <span className="text-slate-600">{benefit}</span>
                      </div>
                    ))}
                  </CardContent>
                </Card>
              </div>
            </div>
          )}

          {/* 黑榜内容 */}
          {activeTab === 'black' && (
            <div className="grid grid-cols-3 gap-6">
              {/* 失信名单 */}
              <div className="col-span-2 space-y-4">
                <Card>
                  <CardHeader className="pb-3">
                    <CardTitle className="text-lg flex items-center gap-2">
                      <AlertTriangle className="h-5 w-5 text-red-500" />
                      失信名单公示
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    {blackList.map((item) => (
                      <div 
                        key={item.id}
                        className="p-5 bg-gradient-to-r from-slate-50 to-slate-100 rounded-xl border border-slate-200 hover:shadow-md transition-shadow"
                      >
                        <div className="flex items-start gap-4">
                          <div className="h-14 w-14 rounded-full bg-gradient-to-br from-slate-600 to-slate-800 flex items-center justify-center text-white font-bold text-lg">
                            {item.name.charAt(0)}
                          </div>
                          <div className="flex-1">
                            <div className="flex items-center gap-3 mb-2">
                              <h4 className="font-semibold text-slate-900">{item.name}</h4>
                              <span className="text-xs text-slate-400">身份证: {item.idMask}</span>
                              <span className={`px-2 py-0.5 rounded-full text-xs font-semibold ${
                                item.status === '公示中' ? 'bg-red-100 text-red-700' : 'bg-amber-100 text-amber-700'
                              }`}>
                                {item.status}
                              </span>
                            </div>
                            <div className="flex items-center gap-4 text-sm mb-3">
                              <span className="flex items-center gap-1 text-slate-500">
                                <Star className="h-4 w-4" />
                                信用分: <span className="font-semibold text-red-600">{item.score}</span>
                              </span>
                              <span className="px-2 py-0.5 rounded bg-red-100 text-red-700 text-xs font-semibold">
                                {item.level}级
                              </span>
                              <span className="flex items-center gap-1 text-slate-500">
                                <Clock className="h-4 w-4" />
                                公示期: {item.duration}
                              </span>
                            </div>
                            <div className="p-3 bg-white rounded-lg mb-3">
                              <p className="text-sm text-slate-600">
                                <span className="font-medium text-slate-900">失信原因：</span>
                                {item.reason}
                              </p>
                            </div>
                            <div className="flex items-center justify-between">
                              <div className="flex items-center gap-2">
                                <span className="text-xs text-slate-400">分类: {item.category}</span>
                                <span className="text-xs text-slate-300">|</span>
                                <span className="text-xs text-slate-400">公示日期: {item.date}</span>
                              </div>
                              <div className="flex items-center gap-2">
                                <span className="text-xs text-red-600 bg-red-50 px-2 py-1 rounded">
                                  惩戒: {item.penalty}
                                </span>
                                <Button variant="outline" size="sm" onClick={() => handleViewDetail(item)}>
                                  <Eye className="h-4 w-4 mr-1" />
                                  详情
                                </Button>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </CardContent>
                </Card>
              </div>

              {/* 侧边栏 */}
              <div className="space-y-4">
                {/* 公示说明 */}
                <Card className="bg-gradient-to-br from-slate-50 to-slate-100 border-slate-300">
                  <CardHeader className="pb-3">
                    <CardTitle className="text-base flex items-center gap-2 text-slate-700">
                      <FileText className="h-5 w-5" />
                      黑榜公示说明
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3 text-sm text-slate-600">
                    <p>• 信用评分低于600分</p>
                    <p>• 有严重违规行为的居民</p>
                    <p>• 公示期根据情节轻重确定</p>
                    <p>• 支持信用修复机制</p>
                  </CardContent>
                </Card>

                {/* 惩戒措施 */}
                <Card>
                  <CardHeader className="pb-3">
                    <CardTitle className="text-base flex items-center gap-2">
                      <Ban className="h-5 w-5 text-red-500" />
                      惩戒措施
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-2">
                    {[
                      "限制参与社区活动",
                      "暂停部分社区服务",
                      "取消优惠政策资格",
                      "纳入重点关注名单",
                      "情节严重报送上级"
                    ].map((penalty, idx) => (
                      <div key={idx} className="flex items-center gap-2 text-sm">
                        <XCircle className="h-4 w-4 text-red-500" />
                        <span className="text-slate-600">{penalty}</span>
                      </div>
                    ))}
                  </CardContent>
                </Card>

                {/* 信用修复 */}
                <Card className="bg-gradient-to-br from-blue-50 to-indigo-50 border-blue-200">
                  <CardHeader className="pb-3">
                    <CardTitle className="text-base flex items-center gap-2 text-blue-700">
                      <Shield className="h-5 w-5" />
                      信用修复指南
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3 text-sm text-blue-800">
                    <p>1. 主动整改失信行为</p>
                    <p>2. 参与社区公益活动</p>
                    <p>3. 提交信用修复申请</p>
                    <p>4. 经审核后逐步恢复</p>
                    <Button className="w-full mt-4 bg-blue-600 hover:bg-blue-700">
                      申请信用修复
                    </Button>
                  </CardContent>
                </Card>
              </div>
            </div>
          )}
        </div>
      </main>
    </div>
  )
}
