'use client'

import * as React from "react"
import { Sidebar } from "@/components/sidebar"
import { cn } from "@/lib/utils"
import {
  AlertTriangle,
  TrendingUp,
  TrendingDown,
  Activity,
  Brain,
  Shield,
  Eye,
  Clock,
  User,
  Building2,
  Store,
  ChevronRight,
  Bell,
  Target,
  Zap,
  FileText,
  Phone,
  MessageSquare,
  CheckCircle2,
  XCircle,
  AlertCircle,
  ArrowUpRight,
  ArrowDownRight,
  Sparkles,
  RefreshCw,
  Filter,
  MoreHorizontal,
  MapPin,
  Calendar,
  BarChart3,
  PieChart,
  LineChart
} from "lucide-react"

// 风险等级配置
const riskLevels = {
  critical: { label: '严重', color: 'rose', bgColor: 'bg-rose-500', textColor: 'text-rose-600', borderColor: 'border-rose-200' },
  high: { label: '高风险', color: 'orange', bgColor: 'bg-orange-500', textColor: 'text-orange-600', borderColor: 'border-orange-200' },
  medium: { label: '中风险', color: 'amber', bgColor: 'bg-amber-500', textColor: 'text-amber-600', borderColor: 'border-amber-200' },
  low: { label: '低风险', color: 'emerald', bgColor: 'bg-emerald-500', textColor: 'text-emerald-600', borderColor: 'border-emerald-200' }
}

// 预警类型配置
const warningTypes = {
  personal: { label: '个人', icon: User, color: 'blue' },
  enterprise: { label: '企业', icon: Building2, color: 'purple' },
  merchant: { label: '商户', icon: Store, color: 'teal' }
}

// 模拟预警数据
const mockWarnings = [
  {
    id: 'W2025011501',
    type: 'personal' as const,
    name: '李某某',
    idCard: '3301**********1234',
    riskLevel: 'critical' as const,
    riskScore: 23,
    previousScore: 68,
    riskFactors: ['多次逾期还款', '频繁投诉记录', '邻里纠纷未解决'],
    location: '西湖区翠苑街道',
    createTime: '2025-01-15 09:23:45',
    aiConfidence: 94,
    trend: 'down' as const,
    status: 'pending' as const
  },
  {
    id: 'W2025011502',
    type: 'enterprise' as const,
    name: '杭州XX科技有限公司',
    idCard: '91330100********XY',
    riskLevel: 'high' as const,
    riskScore: 42,
    previousScore: 71,
    riskFactors: ['环保违规记录', '员工投诉增加', '经营异常'],
    location: '滨江区长河街道',
    createTime: '2025-01-15 08:15:32',
    aiConfidence: 89,
    trend: 'down' as const,
    status: 'processing' as const
  },
  {
    id: 'W2025011503',
    type: 'merchant' as const,
    name: '幸福超市（翠苑店）',
    idCard: '92330100********AB',
    riskLevel: 'medium' as const,
    riskScore: 58,
    previousScore: 72,
    riskFactors: ['食品安全投诉', '证照即将到期'],
    location: '西湖区翠苑街道',
    createTime: '2025-01-15 07:45:18',
    aiConfidence: 85,
    trend: 'down' as const,
    status: 'pending' as const
  },
  {
    id: 'W2025011504',
    type: 'personal' as const,
    name: '王某某',
    idCard: '3301**********5678',
    riskLevel: 'high' as const,
    riskScore: 38,
    previousScore: 62,
    riskFactors: ['违规占道经营', '多次城管处罚', '信用承诺违约'],
    location: '上城区清波街道',
    createTime: '2025-01-14 16:30:22',
    aiConfidence: 91,
    trend: 'down' as const,
    status: 'resolved' as const
  },
  {
    id: 'W2025011505',
    type: 'enterprise' as const,
    name: '浙江YY餐饮管理有限公司',
    idCard: '91330100********CD',
    riskLevel: 'medium' as const,
    riskScore: 55,
    previousScore: 68,
    riskFactors: ['卫生检查不合格', '消防隐患'],
    location: '拱墅区米市巷街道',
    createTime: '2025-01-14 14:20:55',
    aiConfidence: 87,
    trend: 'down' as const,
    status: 'pending' as const
  }
]

// AI处置建议模板
const aiSuggestions: Record<string, { title: string; steps: string[]; talkingPoints: string; deadline: string; priority: string }> = {
  critical: {
    title: '紧急干预方案',
    steps: [
      '立即派遣网格员上门核实情况',
      '启动多部门联合处置机制',
      '约谈当事人了解具体原因',
      '制定个性化信用修复计划',
      '持续跟踪监测，每日更新状态'
    ],
    talkingPoints: '您好，我们注意到您近期的信用状况出现了一些问题，为了帮助您尽快恢复信用，我们希望能与您面谈了解具体情况...',
    deadline: '24小时内',
    priority: '最高优先级'
  },
  high: {
    title: '重点关注方案',
    steps: [
      '48小时内安排专人联系',
      '详细调查风险因素来源',
      '协调相关部门介入处理',
      '提供信用修复指导建议',
      '建立周报跟踪机制'
    ],
    talkingPoints: '您好，根据我们的信用管理系统，您的信用评分近期有所下降，我们想了解一下具体情况，并提供一些帮助...',
    deadline: '48小时内',
    priority: '高优先级'
  },
  medium: {
    title: '常规跟进方案',
    steps: [
      '一周内电话联系确认情况',
      '发送信用预警提醒通知',
      '提供在线信用修复指南',
      '纳入月度重点观察名单'
    ],
    talkingPoints: '您好，这是一条来自信用社区的友情提醒，您的部分信用指标近期有所波动，建议您关注...',
    deadline: '7天内',
    priority: '中优先级'
  },
  low: {
    title: '预防提醒方案',
    steps: [
      '系统自动发送预警短信',
      '推送信用维护知识文章',
      '纳入季度观察名单'
    ],
    talkingPoints: '【信用社区】温馨提示：您的信用状况良好，请继续保持。如有任何疑问，欢迎咨询...',
    deadline: '30天内',
    priority: '一般优先级'
  }
}

export default function AIWarningPage() {
  const [selectedWarning, setSelectedWarning] = React.useState(mockWarnings[0])
  const [isAnalyzing, setIsAnalyzing] = React.useState(false)
  const [analysisComplete, setAnalysisComplete] = React.useState(true)
  const [filterLevel, setFilterLevel] = React.useState<string>('all')
  const [filterType, setFilterType] = React.useState<string>('all')

  // 模拟AI分析
  const runAIAnalysis = () => {
    setIsAnalyzing(true)
    setAnalysisComplete(false)
    setTimeout(() => {
      setIsAnalyzing(false)
      setAnalysisComplete(true)
    }, 3000)
  }

  // 筛选预警列表
  const filteredWarnings = mockWarnings.filter(w => {
    if (filterLevel !== 'all' && w.riskLevel !== filterLevel) return false
    if (filterType !== 'all' && w.type !== filterType) return false
    return true
  })

  // 统计数据
  const stats = {
    critical: mockWarnings.filter(w => w.riskLevel === 'critical').length,
    high: mockWarnings.filter(w => w.riskLevel === 'high').length,
    medium: mockWarnings.filter(w => w.riskLevel === 'medium').length,
    low: mockWarnings.filter(w => w.riskLevel === 'low').length,
    total: mockWarnings.length,
    pending: mockWarnings.filter(w => w.status === 'pending').length,
    processing: mockWarnings.filter(w => w.status === 'processing').length,
    resolved: mockWarnings.filter(w => w.status === 'resolved').length
  }

  const currentSuggestion = aiSuggestions[selectedWarning.riskLevel]
  const TypeIcon = warningTypes[selectedWarning.type].icon

  return (
    <div className="min-h-screen bg-slate-50">
      <Sidebar />
      
      <main className="ml-64 min-h-screen">
        {/* 顶部导航栏 */}
        <header className="sticky top-0 z-40 bg-white/80 backdrop-blur-md border-b border-slate-200">
          <div className="px-8 py-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="h-10 w-10 rounded-xl bg-gradient-to-br from-rose-500 to-orange-500 flex items-center justify-center shadow-lg shadow-rose-500/20">
                  <Brain className="h-5 w-5 text-white" />
                </div>
                <div>
                  <h1 className="text-xl font-bold text-slate-900">AI 信用风险预警</h1>
                  <p className="text-sm text-slate-500">智能预测 · 实时监控 · 主动预防</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-50 border border-emerald-200">
                  <span className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                  </span>
                  <span className="text-sm font-medium text-emerald-700">AI引擎运行中</span>
                </div>
                <button 
                  onClick={runAIAnalysis}
                  disabled={isAnalyzing}
                  className="flex items-center gap-2 px-4 py-2 rounded-lg bg-gradient-to-r from-rose-500 to-orange-500 text-white text-sm font-medium hover:from-rose-600 hover:to-orange-600 transition-all shadow-lg shadow-rose-500/20 disabled:opacity-70"
                >
                  <RefreshCw className={cn("h-4 w-4", isAnalyzing && "animate-spin")} />
                  {isAnalyzing ? '分析中...' : '刷新分析'}
                </button>
              </div>
            </div>
          </div>
        </header>

        <div className="p-8">
          {/* 风险监控大盘 */}
          <div className="grid grid-cols-5 gap-4 mb-8">
            <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-sm">
              <div className="flex items-center justify-between mb-3">
                <span className="text-sm text-slate-500">今日预警总数</span>
                <Activity className="h-5 w-5 text-slate-400" />
              </div>
              <div className="text-3xl font-bold text-slate-900">{stats.total}</div>
              <div className="flex items-center gap-1 mt-2 text-sm text-emerald-600">
                <ArrowDownRight className="h-4 w-4" />
                <span>较昨日 -12%</span>
              </div>
            </div>
            
            <div className="bg-gradient-to-br from-rose-500 to-rose-600 rounded-2xl p-5 text-white shadow-lg shadow-rose-500/20">
              <div className="flex items-center justify-between mb-3">
                <span className="text-sm text-rose-100">严重风险</span>
                <AlertTriangle className="h-5 w-5 text-rose-200" />
              </div>
              <div className="text-3xl font-bold">{stats.critical}</div>
              <div className="text-sm text-rose-200 mt-2">需立即处理</div>
            </div>
            
            <div className="bg-gradient-to-br from-orange-500 to-orange-600 rounded-2xl p-5 text-white shadow-lg shadow-orange-500/20">
              <div className="flex items-center justify-between mb-3">
                <span className="text-sm text-orange-100">高风险</span>
                <AlertCircle className="h-5 w-5 text-orange-200" />
              </div>
              <div className="text-3xl font-bold">{stats.high}</div>
              <div className="text-sm text-orange-200 mt-2">48小时内处理</div>
            </div>
            
            <div className="bg-gradient-to-br from-amber-500 to-amber-600 rounded-2xl p-5 text-white shadow-lg shadow-amber-500/20">
              <div className="flex items-center justify-between mb-3">
                <span className="text-sm text-amber-100">中风险</span>
                <Eye className="h-5 w-5 text-amber-200" />
              </div>
              <div className="text-3xl font-bold">{stats.medium}</div>
              <div className="text-sm text-amber-200 mt-2">持续关注</div>
            </div>
            
            <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-sm">
              <div className="flex items-center justify-between mb-3">
                <span className="text-sm text-slate-500">AI预测准确率</span>
                <Target className="h-5 w-5 text-cyan-500" />
              </div>
              <div className="text-3xl font-bold text-cyan-600">96.8%</div>
              <div className="flex items-center gap-1 mt-2 text-sm text-emerald-600">
                <ArrowUpRight className="h-4 w-4" />
                <span>+2.3%</span>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-12 gap-6">
            {/* 左侧：预警列表 */}
            <div className="col-span-5">
              <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
                <div className="p-5 border-b border-slate-100">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="font-semibold text-slate-900 flex items-center gap-2">
                      <Bell className="h-5 w-5 text-rose-500" />
                      实时预警列表
                    </h3>
                    <span className="text-sm text-slate-500">{filteredWarnings.length} 条记录</span>
                  </div>
                  
                  {/* 筛选器 */}
                  <div className="flex gap-2">
                    <select 
                      value={filterLevel}
                      onChange={(e) => setFilterLevel(e.target.value)}
                      className="flex-1 px-3 py-2 rounded-lg border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-cyan-500/20 focus:border-cyan-500"
                    >
                      <option value="all">全部风险等级</option>
                      <option value="critical">严重风险</option>
                      <option value="high">高风险</option>
                      <option value="medium">中风险</option>
                      <option value="low">低风险</option>
                    </select>
                    <select
                      value={filterType}
                      onChange={(e) => setFilterType(e.target.value)}
                      className="flex-1 px-3 py-2 rounded-lg border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-cyan-500/20 focus:border-cyan-500"
                    >
                      <option value="all">全部类型</option>
                      <option value="personal">个人</option>
                      <option value="enterprise">企业</option>
                      <option value="merchant">商户</option>
                    </select>
                  </div>
                </div>
                
                <div className="divide-y divide-slate-100 max-h-[600px] overflow-y-auto">
                  {filteredWarnings.map((warning) => {
                    const WarnTypeIcon = warningTypes[warning.type].icon
                    const levelConfig = riskLevels[warning.riskLevel]
                    return (
                      <button
                        key={warning.id}
                        onClick={() => setSelectedWarning(warning)}
                        className={cn(
                          "w-full p-4 text-left hover:bg-slate-50 transition-colors",
                          selectedWarning.id === warning.id && "bg-cyan-50 border-l-4 border-l-cyan-500"
                        )}
                      >
                        <div className="flex items-start gap-3">
                          <div className={cn(
                            "h-10 w-10 rounded-xl flex items-center justify-center",
                            warning.riskLevel === 'critical' && "bg-rose-100",
                            warning.riskLevel === 'high' && "bg-orange-100",
                            warning.riskLevel === 'medium' && "bg-amber-100",
                            warning.riskLevel === 'low' && "bg-emerald-100"
                          )}>
                            <WarnTypeIcon className={cn(
                              "h-5 w-5",
                              warning.riskLevel === 'critical' && "text-rose-600",
                              warning.riskLevel === 'high' && "text-orange-600",
                              warning.riskLevel === 'medium' && "text-amber-600",
                              warning.riskLevel === 'low' && "text-emerald-600"
                            )} />
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center gap-2 mb-1">
                              <span className="font-medium text-slate-900 truncate">{warning.name}</span>
                              <span className={cn(
                                "px-2 py-0.5 rounded text-xs font-medium",
                                warning.riskLevel === 'critical' && "bg-rose-100 text-rose-700",
                                warning.riskLevel === 'high' && "bg-orange-100 text-orange-700",
                                warning.riskLevel === 'medium' && "bg-amber-100 text-amber-700",
                                warning.riskLevel === 'low' && "bg-emerald-100 text-emerald-700"
                              )}>
                                {levelConfig.label}
                              </span>
                            </div>
                            <p className="text-sm text-slate-500 mb-2 truncate">{warning.riskFactors[0]}</p>
                            <div className="flex items-center gap-3 text-xs text-slate-400">
                              <span className="flex items-center gap-1">
                                <Clock className="h-3 w-3" />
                                {warning.createTime.split(' ')[1]}
                              </span>
                              <span className="flex items-center gap-1">
                                <MapPin className="h-3 w-3" />
                                {warning.location.split('街道')[0]}
                              </span>
                            </div>
                          </div>
                          <div className="text-right">
                            <div className={cn(
                              "text-2xl font-bold",
                              warning.riskLevel === 'critical' && "text-rose-600",
                              warning.riskLevel === 'high' && "text-orange-600",
                              warning.riskLevel === 'medium' && "text-amber-600",
                              warning.riskLevel === 'low' && "text-emerald-600"
                            )}>
                              {warning.riskScore}
                            </div>
                            <div className="flex items-center gap-1 text-xs text-rose-500">
                              <TrendingDown className="h-3 w-3" />
                              <span>-{warning.previousScore - warning.riskScore}</span>
                            </div>
                          </div>
                        </div>
                      </button>
                    )
                  })}
                </div>
              </div>
            </div>

            {/* 右侧：详情分析 */}
            <div className="col-span-7 space-y-6">
              {/* 预警详情卡片 */}
              <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
                <div className={cn(
                  "p-5 border-b",
                  selectedWarning.riskLevel === 'critical' && "bg-gradient-to-r from-rose-500 to-rose-600",
                  selectedWarning.riskLevel === 'high' && "bg-gradient-to-r from-orange-500 to-orange-600",
                  selectedWarning.riskLevel === 'medium' && "bg-gradient-to-r from-amber-500 to-amber-600",
                  selectedWarning.riskLevel === 'low' && "bg-gradient-to-r from-emerald-500 to-emerald-600"
                )}>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <div className="h-14 w-14 rounded-2xl bg-white/20 backdrop-blur-sm flex items-center justify-center">
                        <TypeIcon className="h-7 w-7 text-white" />
                      </div>
                      <div className="text-white">
                        <div className="flex items-center gap-3">
                          <h2 className="text-xl font-bold">{selectedWarning.name}</h2>
                          <span className="px-2 py-0.5 rounded bg-white/20 text-xs font-medium">
                            {warningTypes[selectedWarning.type].label}
                          </span>
                        </div>
                        <p className="text-sm text-white/80 mt-1">{selectedWarning.idCard}</p>
                      </div>
                    </div>
                    <div className="text-right text-white">
                      <div className="text-sm text-white/80">信用评分</div>
                      <div className="text-4xl font-bold">{selectedWarning.riskScore}</div>
                      <div className="flex items-center gap-1 text-sm text-white/80 justify-end">
                        <TrendingDown className="h-4 w-4" />
                        <span>较上期 -{selectedWarning.previousScore - selectedWarning.riskScore}</span>
                      </div>
                    </div>
                  </div>
                </div>
                
                <div className="p-5">
                  <div className="grid grid-cols-3 gap-4 mb-6">
                    <div className="bg-slate-50 rounded-xl p-4">
                      <div className="text-sm text-slate-500 mb-1">预警编号</div>
                      <div className="font-medium text-slate-900">{selectedWarning.id}</div>
                    </div>
                    <div className="bg-slate-50 rounded-xl p-4">
                      <div className="text-sm text-slate-500 mb-1">所属区域</div>
                      <div className="font-medium text-slate-900">{selectedWarning.location}</div>
                    </div>
                    <div className="bg-slate-50 rounded-xl p-4">
                      <div className="text-sm text-slate-500 mb-1">预警时间</div>
                      <div className="font-medium text-slate-900">{selectedWarning.createTime}</div>
                    </div>
                  </div>
                  
                  {/* 风险因素 */}
                  <div className="mb-6">
                    <h4 className="text-sm font-semibold text-slate-700 mb-3 flex items-center gap-2">
                      <AlertTriangle className="h-4 w-4 text-rose-500" />
                      AI识别风险因素
                    </h4>
                    <div className="space-y-2">
                      {selectedWarning.riskFactors.map((factor, index) => (
                        <div key={index} className="flex items-center gap-3 p-3 rounded-lg bg-rose-50 border border-rose-100">
                          <div className="h-6 w-6 rounded-full bg-rose-500 text-white flex items-center justify-center text-xs font-bold">
                            {index + 1}
                          </div>
                          <span className="text-sm text-rose-700">{factor}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                  
                  {/* AI置信度 */}
                  <div className="flex items-center gap-4 p-4 rounded-xl bg-gradient-to-r from-cyan-50 to-blue-50 border border-cyan-100">
                    <div className="h-12 w-12 rounded-xl bg-gradient-to-br from-cyan-500 to-blue-500 flex items-center justify-center shadow-lg shadow-cyan-500/20">
                      <Brain className="h-6 w-6 text-white" />
                    </div>
                    <div className="flex-1">
                      <div className="text-sm text-slate-600 mb-1">AI分析置信度</div>
                      <div className="flex items-center gap-3">
                        <div className="flex-1 h-2 bg-slate-200 rounded-full overflow-hidden">
                          <div 
                            className="h-full bg-gradient-to-r from-cyan-500 to-blue-500 rounded-full transition-all duration-500"
                            style={{ width: `${selectedWarning.aiConfidence}%` }}
                          />
                        </div>
                        <span className="text-lg font-bold text-cyan-600">{selectedWarning.aiConfidence}%</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* AI处置建议 */}
              <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
                <div className="p-5 border-b border-slate-100 bg-gradient-to-r from-slate-800 to-slate-900">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3 text-white">
                      <Sparkles className="h-5 w-5 text-cyan-400" />
                      <h3 className="font-semibold">AI 智能处置建议</h3>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className={cn(
                        "px-3 py-1 rounded-full text-xs font-medium",
                        selectedWarning.riskLevel === 'critical' && "bg-rose-500 text-white",
                        selectedWarning.riskLevel === 'high' && "bg-orange-500 text-white",
                        selectedWarning.riskLevel === 'medium' && "bg-amber-500 text-white",
                        selectedWarning.riskLevel === 'low' && "bg-emerald-500 text-white"
                      )}>
                        {currentSuggestion.priority}
                      </span>
                      <span className="px-3 py-1 rounded-full bg-white/10 text-white text-xs">
                        处理时限：{currentSuggestion.deadline}
                      </span>
                    </div>
                  </div>
                </div>
                
                <div className="p-5">
                  <h4 className="font-semibold text-slate-900 mb-4 flex items-center gap-2">
                    <Target className="h-4 w-4 text-cyan-500" />
                    {currentSuggestion.title}
                  </h4>
                  
                  <div className="space-y-3 mb-6">
                    {currentSuggestion.steps.map((step, index) => (
                      <div key={index} className="flex items-start gap-3">
                        <div className="h-6 w-6 rounded-full bg-cyan-100 text-cyan-600 flex items-center justify-center text-xs font-bold flex-shrink-0 mt-0.5">
                          {index + 1}
                        </div>
                        <span className="text-sm text-slate-700">{step}</span>
                      </div>
                    ))}
                  </div>
                  
                  <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 mb-6">
                    <div className="flex items-center gap-2 mb-2">
                      <MessageSquare className="h-4 w-4 text-slate-500" />
                      <span className="text-sm font-medium text-slate-700">话术参考</span>
                    </div>
                    <p className="text-sm text-slate-600 italic">"{currentSuggestion.talkingPoints}"</p>
                  </div>
                  
                  <div className="flex gap-3">
                    <button className="flex-1 flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-500 text-white font-medium hover:from-cyan-600 hover:to-blue-600 transition-all shadow-lg shadow-cyan-500/20">
                      <Phone className="h-4 w-4" />
                      立即联系
                    </button>
                    <button className="flex-1 flex items-center justify-center gap-2 px-4 py-3 rounded-xl border border-slate-200 text-slate-700 font-medium hover:bg-slate-50 transition-colors">
                      <FileText className="h-4 w-4" />
                      生成报告
                    </button>
                    <button className="flex items-center justify-center gap-2 px-4 py-3 rounded-xl border border-slate-200 text-slate-700 font-medium hover:bg-slate-50 transition-colors">
                      <CheckCircle2 className="h-4 w-4" />
                      标记处理
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* 底部：AI能力说明 */}
          <div className="mt-8 p-6 rounded-2xl bg-gradient-to-r from-slate-800 to-slate-900 text-white">
            <div className="flex items-center gap-3 mb-6">
              <Brain className="h-6 w-6 text-cyan-400" />
              <h3 className="text-lg font-semibold">AI风险预警引擎能力</h3>
            </div>
            <div className="grid grid-cols-4 gap-6">
              <div className="p-4 rounded-xl bg-white/5 border border-white/10">
                <div className="h-10 w-10 rounded-lg bg-rose-500/20 flex items-center justify-center mb-3">
                  <Activity className="h-5 w-5 text-rose-400" />
                </div>
                <h4 className="font-medium mb-1">实时行为监测</h4>
                <p className="text-sm text-slate-400">7x24小时监控信用行为变化，毫秒级风险感知</p>
              </div>
              <div className="p-4 rounded-xl bg-white/5 border border-white/10">
                <div className="h-10 w-10 rounded-lg bg-orange-500/20 flex items-center justify-center mb-3">
                  <BarChart3 className="h-5 w-5 text-orange-400" />
                </div>
                <h4 className="font-medium mb-1">多维度分析</h4>
                <p className="text-sm text-slate-400">融合50+风险指标，构建全景风险画像</p>
              </div>
              <div className="p-4 rounded-xl bg-white/5 border border-white/10">
                <div className="h-10 w-10 rounded-lg bg-cyan-500/20 flex items-center justify-center mb-3">
                  <LineChart className="h-5 w-5 text-cyan-400" />
                </div>
                <h4 className="font-medium mb-1">趋势预测</h4>
                <p className="text-sm text-slate-400">基于时序模型预测未来风险走势</p>
              </div>
              <div className="p-4 rounded-xl bg-white/5 border border-white/10">
                <div className="h-10 w-10 rounded-lg bg-emerald-500/20 flex items-center justify-center mb-3">
                  <Zap className="h-5 w-5 text-emerald-400" />
                </div>
                <h4 className="font-medium mb-1">智能决策</h4>
                <p className="text-sm text-slate-400">自动生成处置方案，提升响应效率300%</p>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
