'use client'

import * as React from 'react'
import { Sidebar } from '@/components/sidebar'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { CreditScoreGauge } from '@/components/credit-detail/credit-score-gauge'
import { ScoreDimension } from '@/components/credit-detail/score-dimension'
import { CreditHistoryChart } from '@/components/credit-detail/credit-history-chart'
import { CreditRecordList } from '@/components/credit-detail/credit-record-list'
import { useToast } from '@/components/ui/toast'
import { 
  ArrowLeft,
  Download,
  Edit3,
  Share2,
  Printer,
  Phone,
  Mail,
  MapPin,
  Calendar,
  Building2,
  User,
  Shield,
  Clock,
  FileText,
  Award,
  AlertTriangle,
  CheckCircle,
  RefreshCw,
  MoreHorizontal
} from 'lucide-react'

// 档案详情数据
const archiveData = {
  id: 'CR2026011501',
  type: 'personal', // personal | enterprise | merchant
  name: '王建国',
  avatar: '王',
  idNumber: '310***********1234',
  phone: '138****5678',
  email: 'wang***@example.com',
  address: '幸福街道建设路15号3单元501室',
  creditScore: 785,
  creditLevel: 'AA级',
  totalPoints: 2680,
  availablePoints: 1520,
  createTime: '2023-06-15',
  updateTime: '2026-01-15 14:30:25',
  status: 'normal', // normal | warning | frozen
}

// 评分维度数据
const dimensionData = [
  { name: '身份认证', score: 95, maxScore: 100, weight: '15%', trend: 'stable' as const },
  { name: '履约记录', score: 168, maxScore: 200, weight: '25%', trend: 'up' as const },
  { name: '社会贡献', score: 142, maxScore: 200, weight: '20%', trend: 'up' as const },
  { name: '信用历史', score: 180, maxScore: 200, weight: '20%', trend: 'stable' as const },
  { name: '行为规范', score: 85, maxScore: 100, weight: '10%', trend: 'down' as const },
  { name: '资产情况', score: 115, maxScore: 150, weight: '10%', trend: 'up' as const },
]

// 历史趋势数据
const historyData = [
  { date: '2025-07', score: 735, event: '初始评分' },
  { date: '2025-08', score: 748, event: '志愿服务 +15' },
  { date: '2025-09', score: 755, event: '社区活动 +8' },
  { date: '2025-10', score: 768, event: '合同履约 +15' },
  { date: '2025-11', score: 760, event: '轻微违规 -10' },
  { date: '2025-12', score: 778, event: '好人好事 +20' },
  { date: '2026-01', score: 785, event: '本月评估 +8' },
]

// 信用记录数据
const creditRecords = [
  { id: '1', date: '2026-01-15', type: 'increase' as const, category: '志愿服务', description: '参与社区环保志愿活动', points: 15, source: '社区志愿服务系统', status: 'verified' as const },
  { id: '2', date: '2026-01-10', type: 'increase' as const, category: '社区活动', description: '组织邻里互助活动', points: 10, source: '社区活动管理', status: 'verified' as const },
  { id: '3', date: '2026-01-05', type: 'decrease' as const, category: '违规处罚', description: '车辆违规停放警告', points: 5, source: '城管执法系统', status: 'pending' as const },
  { id: '4', date: '2025-12-28', type: 'increase' as const, category: '合同履约', description: '物业费按时缴纳（连续12个月）', points: 20, source: '物业管理系统', status: 'verified' as const },
  { id: '5', date: '2025-12-20', type: 'increase' as const, category: '志愿服务', description: '参与疫情防控志愿服务', points: 25, source: '社区志愿服务系统', status: 'verified' as const },
]

// 积分明细
const pointsDetails = [
  { label: '累计获得', value: 3200, color: 'text-success' },
  { label: '累计消费', value: 520, color: 'text-warning' },
  { label: '已过期', value: 160, color: 'text-muted-foreground' },
  { label: '当前可用', value: 1520, color: 'text-primary' },
]

export default function CreditArchiveDetail() {
  const [activeNav, setActiveNav] = React.useState('credit-archive')
  const [activeTab, setActiveTab] = React.useState<'records' | 'points'>('records')
  const { addToast } = useToast()

  const handleBack = () => {
    addToast({ type: 'info', title: '返回列表', message: '正在返回档案列表...' })
  }

  const handleExport = () => {
    addToast({ type: 'success', title: '导出成功', message: '信用报告已开始生成，请稍候下载' })
  }

  const handleEdit = () => {
    addToast({ type: 'info', title: '编辑档案', message: '正在进入编辑模式...' })
  }

  const handleShare = () => {
    addToast({ type: 'success', title: '分享链接已复制', message: '有效期24小时' })
  }

  const handlePrint = () => {
    addToast({ type: 'info', title: '正在准备打印', message: '请稍候...' })
  }

  const handleRefresh = () => {
    addToast({ type: 'success', title: '数据已刷新', message: '已获取最新信用数据' })
  }

  const handleViewRecordDetail = (record: any) => {
    addToast({ type: 'info', title: '查看详情', message: `正在查看: ${record.description}` })
  }

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'normal':
        return (
          <span className="inline-flex items-center gap-1 px-2 py-1 rounded-full bg-success/10 text-success text-sm font-medium">
            <CheckCircle className="h-4 w-4" />
            正常
          </span>
        )
      case 'warning':
        return (
          <span className="inline-flex items-center gap-1 px-2 py-1 rounded-full bg-warning/10 text-warning text-sm font-medium">
            <AlertTriangle className="h-4 w-4" />
            关注
          </span>
        )
      case 'frozen':
        return (
          <span className="inline-flex items-center gap-1 px-2 py-1 rounded-full bg-destructive/10 text-destructive text-sm font-medium">
            <Shield className="h-4 w-4" />
            冻结
          </span>
        )
      default:
        return null
    }
  }

  return (
    <div className="flex min-h-screen bg-background">
      <Sidebar 
        activeItem={activeNav} 
        onNavigate={setActiveNav}
      />
      
      <main className="flex-1 ml-64 p-8">
        {/* 顶部导航 */}
        <header className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-4">
            <Button variant="ghost" size="sm" onClick={handleBack}>
              <ArrowLeft className="h-4 w-4 mr-2" />
              返回列表
            </Button>
            <div className="h-4 w-px bg-border" />
            <h1 className="text-xl font-bold text-foreground">信用档案详情</h1>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm" onClick={handleRefresh}>
              <RefreshCw className="h-4 w-4 mr-2" />
              刷新
            </Button>
            <Button variant="outline" size="sm" onClick={handlePrint}>
              <Printer className="h-4 w-4 mr-2" />
              打印
            </Button>
            <Button variant="outline" size="sm" onClick={handleShare}>
              <Share2 className="h-4 w-4 mr-2" />
              分享
            </Button>
            <Button variant="outline" size="sm" onClick={handleEdit}>
              <Edit3 className="h-4 w-4 mr-2" />
              编辑
            </Button>
            <Button size="sm" onClick={handleExport}>
              <Download className="h-4 w-4 mr-2" />
              导出报告
            </Button>
          </div>
        </header>

        {/* 主要内容区 */}
        <div className="grid grid-cols-3 gap-6">
          {/* 左侧：基本信息 + 评分维度 */}
          <div className="space-y-6">
            {/* 基本信息卡片 */}
            <Card>
              <CardContent className="pt-6">
                {/* 头像和基本信息 */}
                <div className="flex items-start gap-4 mb-6">
                  <div className="h-16 w-16 rounded-2xl gradient-primary flex items-center justify-center text-2xl font-bold text-white">
                    {archiveData.avatar}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <h2 className="text-xl font-bold text-foreground">{archiveData.name}</h2>
                      {getStatusBadge(archiveData.status)}
                    </div>
                    <p className="text-sm text-muted-foreground">档案编号: {archiveData.id}</p>
                  </div>
                </div>

                {/* 详细信息 */}
                <div className="space-y-3">
                  <div className="flex items-center gap-3 text-sm">
                    <User className="h-4 w-4 text-muted-foreground" />
                    <span className="text-muted-foreground w-20">身份证号</span>
                    <span className="text-foreground">{archiveData.idNumber}</span>
                  </div>
                  <div className="flex items-center gap-3 text-sm">
                    <Phone className="h-4 w-4 text-muted-foreground" />
                    <span className="text-muted-foreground w-20">联系电话</span>
                    <span className="text-foreground">{archiveData.phone}</span>
                  </div>
                  <div className="flex items-center gap-3 text-sm">
                    <Mail className="h-4 w-4 text-muted-foreground" />
                    <span className="text-muted-foreground w-20">电子邮箱</span>
                    <span className="text-foreground">{archiveData.email}</span>
                  </div>
                  <div className="flex items-start gap-3 text-sm">
                    <MapPin className="h-4 w-4 text-muted-foreground mt-0.5" />
                    <span className="text-muted-foreground w-20">居住地址</span>
                    <span className="text-foreground flex-1">{archiveData.address}</span>
                  </div>
                  <div className="flex items-center gap-3 text-sm">
                    <Calendar className="h-4 w-4 text-muted-foreground" />
                    <span className="text-muted-foreground w-20">建档日期</span>
                    <span className="text-foreground">{archiveData.createTime}</span>
                  </div>
                  <div className="flex items-center gap-3 text-sm">
                    <Clock className="h-4 w-4 text-muted-foreground" />
                    <span className="text-muted-foreground w-20">更新时间</span>
                    <span className="text-foreground">{archiveData.updateTime}</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* 评分维度 */}
            <Card>
              <CardHeader className="pb-4">
                <CardTitle className="text-base">评分维度分析</CardTitle>
              </CardHeader>
              <CardContent>
                <ScoreDimension dimensions={dimensionData} />
              </CardContent>
            </Card>
          </div>

          {/* 中间：信用评分 + 历史趋势 */}
          <div className="space-y-6">
            {/* 信用评分卡片 */}
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-base">信用评分</CardTitle>
              </CardHeader>
              <CardContent className="flex flex-col items-center">
                <CreditScoreGauge 
                  score={archiveData.creditScore}
                  level={archiveData.creditLevel}
                  size={220}
                />
                
                {/* 积分统计 */}
                <div className="w-full mt-6 pt-6 border-t grid grid-cols-2 gap-4">
                  <div className="text-center p-3 rounded-lg bg-primary/5">
                    <div className="text-2xl font-bold text-primary">{archiveData.totalPoints.toLocaleString()}</div>
                    <div className="text-xs text-muted-foreground">累计积分</div>
                  </div>
                  <div className="text-center p-3 rounded-lg bg-success/5">
                    <div className="text-2xl font-bold text-success">{archiveData.availablePoints.toLocaleString()}</div>
                    <div className="text-xs text-muted-foreground">可用积分</div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* 历史趋势 */}
            <Card>
              <CardHeader className="pb-4">
                <div className="flex items-center justify-between">
                  <CardTitle className="text-base">信用趋势</CardTitle>
                  <div className="flex gap-1">
                    <Button variant="ghost" size="sm" className="text-xs h-7">近6月</Button>
                    <Button variant="ghost" size="sm" className="text-xs h-7">近1年</Button>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <CreditHistoryChart data={historyData} height={220} />
              </CardContent>
            </Card>
          </div>

          {/* 右侧：信用记录 */}
          <div>
            <Card className="h-full">
              <CardHeader className="pb-4">
                <div className="flex items-center justify-between">
                  <CardTitle className="text-base">信用记录</CardTitle>
                  <div className="flex gap-1">
                    <Button 
                      variant={activeTab === 'records' ? 'secondary' : 'ghost'} 
                      size="sm" 
                      className="text-xs h-7"
                      onClick={() => setActiveTab('records')}
                    >
                      变更记录
                    </Button>
                    <Button 
                      variant={activeTab === 'points' ? 'secondary' : 'ghost'} 
                      size="sm" 
                      className="text-xs h-7"
                      onClick={() => setActiveTab('points')}
                    >
                      积分明细
                    </Button>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                {activeTab === 'records' ? (
                  <>
                    <CreditRecordList 
                      records={creditRecords}
                      onViewDetail={handleViewRecordDetail}
                    />
                    <Button variant="outline" size="sm" className="w-full mt-4">
                      查看全部记录
                    </Button>
                  </>
                ) : (
                  <div className="space-y-4">
                    {/* 积分汇总 */}
                    <div className="grid grid-cols-2 gap-3">
                      {pointsDetails.map((item, index) => (
                        <div key={index} className="p-3 rounded-lg border bg-muted/30">
                          <div className={`text-xl font-bold ${item.color}`}>
                            {item.value.toLocaleString()}
                          </div>
                          <div className="text-xs text-muted-foreground">{item.label}</div>
                        </div>
                      ))}
                    </div>
                    
                    {/* 积分使用记录 */}
                    <div className="space-y-3 mt-4">
                      <h4 className="text-sm font-medium text-foreground">最近使用</h4>
                      <div className="space-y-2">
                        {[
                          { desc: '兑换停车券', points: -200, date: '2026-01-10' },
                          { desc: '兑换超市优惠券', points: -150, date: '2025-12-25' },
                          { desc: '公交卡充值', points: -100, date: '2025-12-15' },
                        ].map((item, index) => (
                          <div key={index} className="flex items-center justify-between p-3 rounded-lg bg-muted/30">
                            <div>
                              <div className="text-sm font-medium text-foreground">{item.desc}</div>
                              <div className="text-xs text-muted-foreground">{item.date}</div>
                            </div>
                            <span className="text-sm font-bold text-warning">{item.points}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                    
                    <Button variant="outline" size="sm" className="w-full mt-2">
                      积分兑换商城
                    </Button>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
    </div>
  )
}
