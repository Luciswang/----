'use client'

import * as React from 'react'
import { useRouter } from 'next/navigation'
import { Sidebar } from '@/components/sidebar'
import { StatCard } from '@/components/ui/stat-card'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { ChartBar, ChartDonut, ChartLegend } from '@/components/ui/charts'
import { useToast } from '@/components/ui/toast'
import { 
  RefreshCw, 
  Users,
  Star,
  AlertTriangle,
  TrendingUp,
  TrendingDown,
  Award,
  FileText,
  Eye,
  MoreHorizontal,
  ChevronRight,
  Building2,
  Store,
  UserCircle,
  Shield,
  Download,
  Filter
} from 'lucide-react'

// 信用管理相关数据
const creditStats = [
  { title: '信用档案总数', value: '2,856', change: 156, subtitle: '本月新增', accent: 'primary' as const, icon: <Users className="h-6 w-6" /> },
  { title: '平均信用分', value: '752', change: 2.3, subtitle: '较上月', accent: 'success' as const, icon: <Star className="h-6 w-6" /> },
  { title: '优良率', value: '89.2%', change: 1.5, subtitle: '信用等级A及以上', accent: 'info' as const, icon: <Award className="h-6 w-6" /> },
  { title: '预警数量', value: '7', change: -3, subtitle: '待处理', accent: 'warning' as const, icon: <AlertTriangle className="h-6 w-6" /> },
]

const archiveStats = [
  { title: '个人档案', value: '2,156', change: 89, subtitle: '本月新增', accent: 'secondary' as const, icon: <UserCircle className="h-6 w-6" /> },
  { title: '企业档案', value: '423', change: 32, subtitle: '本月新增', accent: 'secondary' as const, icon: <Building2 className="h-6 w-6" /> },
  { title: '商户档案', value: '277', change: 35, subtitle: '本月新增', accent: 'secondary' as const, icon: <Store className="h-6 w-6" /> },
  { title: '报告生成', value: '1,234', change: 156, subtitle: '本月累计', accent: 'secondary' as const, icon: <FileText className="h-6 w-6" /> },
]

// 信用评分趋势数据
const scoreTrendData = [
  { label: '7月', value: 735 },
  { label: '8月', value: 742 },
  { label: '9月', value: 738 },
  { label: '10月', value: 745 },
  { label: '11月', value: 748 },
  { label: '12月', value: 752 },
]

// 信用等级分布
const creditLevelData = [
  { label: 'AAA级 (优秀)', value: 856, color: 'hsl(142, 71%, 45%)', percentage: 30 },
  { label: 'AA级 (良好)', value: 1142, color: 'hsl(180, 70%, 42%)', percentage: 40 },
  { label: 'A级 (一般)', value: 543, color: 'hsl(214, 100%, 55%)', percentage: 19 },
  { label: 'B级 (关注)', value: 228, color: 'hsl(38, 92%, 50%)', percentage: 8 },
  { label: 'C级 (预警)', value: 87, color: 'hsl(0, 84%, 60%)', percentage: 3 },
]

// 预警信息
const warningList = [
  { id: 1, name: '张某某', type: '个人', issue: '信用分连续3月下降', level: '高', score: 580, time: '2小时前' },
  { id: 2, name: '某某科技有限公司', type: '企业', issue: '存在未履行合同', level: '高', score: 520, time: '5小时前' },
  { id: 3, name: '李某某', type: '个人', issue: '社区违规行为', level: '中', score: 620, time: '1天前' },
  { id: 4, name: '某某便利店', type: '商户', issue: '经营资质即将过期', level: '低', score: 680, time: '2天前' },
]

// 最新档案
const recentArchives = [
  { id: 1, name: '王建国', type: '个人', score: 785, level: 'AA', trend: 'up', change: 12, createTime: '2026-01-15' },
  { id: 2, name: '某某物业管理公司', type: '企业', score: 820, level: 'AAA', trend: 'up', change: 8, createTime: '2026-01-14' },
  { id: 3, name: '李明华', type: '个人', score: 692, level: 'A', trend: 'down', change: -5, createTime: '2026-01-14' },
  { id: 4, name: '幸福超市', type: '商户', score: 756, level: 'AA', trend: 'up', change: 15, createTime: '2026-01-13' },
  { id: 5, name: '张小红', type: '个人', score: 845, level: 'AAA', trend: 'up', change: 3, createTime: '2026-01-13' },
]

// 积分活动
const pointsActivities = [
  { id: 1, title: '志愿服务活动', points: '+50', participants: 156, deadline: '2026-01-20' },
  { id: 2, title: '社区环保行动', points: '+30', participants: 89, deadline: '2026-01-25' },
  { id: 3, title: '邻里互助计划', points: '+20', participants: 234, deadline: '2026-01-31' },
]

export default function CreditDashboard() {
  const [currentTime, setCurrentTime] = React.useState(new Date())
  const { addToast } = useToast()
  const router = useRouter()

  React.useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000)
    return () => clearInterval(timer)
  }, [])

  const handleRefresh = () => {
    addToast({ type: 'success', title: '数据已刷新', message: '已获取最新信用数据' })
  }

  const handleStatClick = (title: string) => {
    addToast({ type: 'info', title: `查看${title}详情`, message: '正在跳转到详情页面...' })
  }

  const handleViewArchive = (id: number, name: string) => {
    addToast({ type: 'info', title: '查看档案', message: `正在打开 ${name} 的信用档案...` })
    router.push(`/archive/${id}`)
  }

  const handleExport = () => {
    addToast({ type: 'success', title: '导出成功', message: '信用报告已开始生成' })
  }

  const formatDate = (date: Date) => {
    return date.toLocaleString('zh-CN', {
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit'
    })
  }

  const getLevelColor = (level: string) => {
    switch (level) {
      case 'AAA': return 'bg-success/10 text-success'
      case 'AA': return 'bg-secondary/10 text-secondary'
      case 'A': return 'bg-primary/10 text-primary'
      case 'B': return 'bg-warning/10 text-warning'
      case 'C': return 'bg-destructive/10 text-destructive'
      default: return 'bg-muted text-muted-foreground'
    }
  }

  const getWarningLevelColor = (level: string) => {
    switch (level) {
      case '高': return 'bg-destructive/10 text-destructive'
      case '中': return 'bg-warning/10 text-warning'
      case '低': return 'bg-info/10 text-info'
      default: return 'bg-muted text-muted-foreground'
    }
  }

  return (
    <div className="flex min-h-screen bg-background">
      <Sidebar />
      
      <main className="flex-1 ml-64 p-8">
        {/* Page Header */}
        <header className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-2xl font-bold text-foreground">信用管理总览</h1>
            <p className="text-sm text-muted-foreground mt-1">实时监控社区信用数据</p>
          </div>
          <div className="flex items-center gap-4">
            <div className="text-right">
              <div className="text-sm font-medium text-foreground">{formatDate(currentTime)}</div>
              <div className="text-xs text-muted-foreground">幸福街道信用管理中心</div>
            </div>
            <Button onClick={handleExport} variant="outline" size="sm">
              <Download className="h-4 w-4 mr-2" />
              导出报告
            </Button>
            <Button onClick={handleRefresh} size="sm">
              <RefreshCw className="h-4 w-4 mr-2" />
              刷新数据
            </Button>
          </div>
        </header>

        {/* Core Stats Grid */}
        <div className="grid grid-cols-4 gap-5 mb-6">
          {creditStats.map((stat) => (
            <StatCard
              key={stat.title}
              title={stat.title}
              value={stat.value}
              change={stat.change}
              subtitle={stat.subtitle}
              accent={stat.accent}
              icon={stat.icon}
              onClick={() => handleStatClick(stat.title)}
            />
          ))}
        </div>

        {/* Archive Stats */}
        <div className="grid grid-cols-4 gap-5 mb-8">
          {archiveStats.map((stat) => (
            <StatCard
              key={stat.title}
              title={stat.title}
              value={stat.value}
              change={stat.change}
              subtitle={stat.subtitle}
              accent={stat.accent}
              icon={stat.icon}
              onClick={() => handleStatClick(stat.title)}
            />
          ))}
        </div>

        {/* Charts Section */}
        <div className="grid grid-cols-3 gap-6 mb-8">
          {/* Score Trend Chart */}
          <Card className="col-span-2">
            <CardHeader className="flex flex-row items-center justify-between">
              <div>
                <CardTitle className="text-base">信用评分趋势</CardTitle>
                <p className="text-xs text-muted-foreground mt-1">近6个月平均信用分变化</p>
              </div>
              <div className="flex gap-2">
                <Button variant="ghost" size="sm" className="text-xs">月度</Button>
                <Button variant="ghost" size="sm" className="text-xs">季度</Button>
                <Button variant="ghost" size="sm" className="text-xs">年度</Button>
              </div>
            </CardHeader>
            <CardContent>
              <ChartBar data={scoreTrendData} height={180} />
              <div className="flex items-center justify-between mt-4 pt-4 border-t">
                <div className="text-center">
                  <div className="text-lg font-bold text-foreground">752</div>
                  <div className="text-xs text-muted-foreground">当前平均分</div>
                </div>
                <div className="text-center">
                  <div className="flex items-center justify-center gap-1 text-lg font-bold text-success">
                    <TrendingUp className="h-4 w-4" />
                    +17
                  </div>
                  <div className="text-xs text-muted-foreground">半年增长</div>
                </div>
                <div className="text-center">
                  <div className="text-lg font-bold text-foreground">89.2%</div>
                  <div className="text-xs text-muted-foreground">优良率</div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Credit Level Distribution */}
          <Card>
            <CardHeader>
              <CardTitle className="text-base">信用等级分布</CardTitle>
              <p className="text-xs text-muted-foreground">各等级档案数量占比</p>
            </CardHeader>
            <CardContent className="flex flex-col items-center gap-6">
              <ChartDonut data={creditLevelData} size={140} thickness={20} />
              <ChartLegend data={creditLevelData} />
            </CardContent>
          </Card>
        </div>

        {/* Bottom Section */}
        <div className="grid grid-cols-3 gap-6">
          {/* Warning List */}
          <Card className="col-span-2">
            <CardHeader className="flex flex-row items-center justify-between">
              <div className="flex items-center gap-2">
                <CardTitle className="text-base">信用预警</CardTitle>
                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-destructive/10 text-destructive text-xs font-medium">
                  <span className="w-1.5 h-1.5 rounded-full bg-destructive animate-pulse"></span>
                  7 条待处理
                </span>
              </div>
              <Button variant="ghost" size="sm" className="text-xs">
                查看全部 <ChevronRight className="h-4 w-4 ml-1" />
              </Button>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {warningList.map((warning) => (
                  <div 
                    key={warning.id} 
                    className="flex items-center gap-4 p-3 rounded-lg border hover:border-primary/50 hover:shadow-sm transition-all cursor-pointer"
                    onClick={() => handleViewArchive(warning.id, warning.name)}
                  >
                    <div className="h-10 w-10 rounded-full bg-destructive/10 flex items-center justify-center flex-shrink-0">
                      <AlertTriangle className="h-5 w-5 text-destructive" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-medium text-foreground">{warning.name}</span>
                        <span className="px-1.5 py-0.5 rounded bg-muted text-xs text-muted-foreground">{warning.type}</span>
                        <span className={`px-1.5 py-0.5 rounded text-xs font-medium ${getWarningLevelColor(warning.level)}`}>
                          {warning.level}风险
                        </span>
                      </div>
                      <p className="text-sm text-muted-foreground mt-0.5">{warning.issue}</p>
                    </div>
                    <div className="text-right flex-shrink-0">
                      <div className="text-sm font-bold text-destructive">{warning.score}分</div>
                      <div className="text-xs text-muted-foreground">{warning.time}</div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Points Activities */}
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle className="text-base">积分活动</CardTitle>
              <Button variant="ghost" size="sm" className="text-xs">
                更多 <ChevronRight className="h-4 w-4 ml-1" />
              </Button>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {pointsActivities.map((activity) => (
                  <div 
                    key={activity.id} 
                    className="p-3 rounded-lg border hover:border-primary/50 hover:shadow-sm transition-all cursor-pointer"
                  >
                    <div className="flex items-start justify-between mb-2">
                      <h4 className="text-sm font-medium text-foreground">{activity.title}</h4>
                      <span className="px-2 py-0.5 rounded bg-success/10 text-success text-xs font-bold">
                        {activity.points}
                      </span>
                    </div>
                    <div className="flex items-center justify-between text-xs text-muted-foreground">
                      <span>{activity.participants} 人参与</span>
                      <span>截止 {activity.deadline}</span>
                    </div>
                  </div>
                ))}
              </div>
              <Button className="w-full mt-4" variant="outline" size="sm">
                查看全部活动
              </Button>
            </CardContent>
          </Card>
        </div>

        {/* Recent Archives Table */}
        <Card className="mt-6">
          <CardHeader className="flex flex-row items-center justify-between">
            <div>
              <CardTitle className="text-base">最新信用档案</CardTitle>
              <p className="text-xs text-muted-foreground mt-1">最近创建或更新的信用档案</p>
            </div>
            <div className="flex items-center gap-3">
              <Button variant="outline" size="sm">
                <Filter className="h-4 w-4 mr-2" />
                筛选
              </Button>
              <Button size="sm" onClick={() => addToast({ type: 'info', title: '功能开发中', message: '新建档案功能即将上线' })}>
                新建档案
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            <div className="rounded-lg border overflow-hidden">
              <table className="w-full">
                <thead className="bg-muted/50">
                  <tr>
                    <th className="px-4 py-3 text-left text-xs font-medium text-muted-foreground">档案名称</th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-muted-foreground">类型</th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-muted-foreground">信用分</th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-muted-foreground">等级</th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-muted-foreground">趋势</th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-muted-foreground">创建时间</th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-muted-foreground">操作</th>
                  </tr>
                </thead>
                <tbody className="divide-y">
                  {recentArchives.map((archive) => (
                    <tr key={archive.id} className="hover:bg-muted/30 transition-colors">
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-3">
                          <div className="h-8 w-8 rounded-full bg-primary/10 flex items-center justify-center">
                            {archive.type === '个人' ? (
                              <UserCircle className="h-4 w-4 text-primary" />
                            ) : archive.type === '企业' ? (
                              <Building2 className="h-4 w-4 text-primary" />
                            ) : (
                              <Store className="h-4 w-4 text-primary" />
                            )}
                          </div>
                          <span className="text-sm font-medium text-foreground">{archive.name}</span>
                        </div>
                      </td>
                      <td className="px-4 py-3">
                        <span className="px-2 py-0.5 rounded bg-muted text-xs text-muted-foreground">
                          {archive.type}
                        </span>
                      </td>
                      <td className="px-4 py-3 text-sm font-bold text-foreground">{archive.score}</td>
                      <td className="px-4 py-3">
                        <span className={`px-2 py-0.5 rounded text-xs font-medium ${getLevelColor(archive.level)}`}>
                          {archive.level}
                        </span>
                      </td>
                      <td className="px-4 py-3">
                        <div className={`flex items-center gap-1 text-sm font-medium ${
                          archive.trend === 'up' ? 'text-success' : 'text-destructive'
                        }`}>
                          {archive.trend === 'up' ? (
                            <TrendingUp className="h-4 w-4" />
                          ) : (
                            <TrendingDown className="h-4 w-4" />
                          )}
                          {archive.change > 0 ? '+' : ''}{archive.change}
                        </div>
                      </td>
                      <td className="px-4 py-3 text-sm text-muted-foreground">{archive.createTime}</td>
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-1">
                          <Button 
                            variant="ghost" 
                            size="sm" 
                            className="text-xs h-7 px-2"
                            onClick={() => handleViewArchive(archive.id, archive.name)}
                          >
                            <Eye className="h-3 w-3 mr-1" />
                            查看
                          </Button>
                          <Button variant="ghost" size="sm" className="text-xs h-7 px-2">
                            <FileText className="h-3 w-3 mr-1" />
                            报告
                          </Button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>
      </main>
    </div>
  )
}
