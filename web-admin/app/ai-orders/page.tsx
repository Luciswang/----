'use client'

import * as React from 'react'
import { Sidebar } from '@/components/sidebar'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { useToast } from '@/components/ui/toast'
import { 
  Sparkles,
  Bot,
  Zap,
  Target,
  Clock,
  User,
  MapPin,
  AlertTriangle,
  CheckCircle,
  ArrowRight,
  RefreshCw,
  Mic,
  Camera,
  Send,
  FileText,
  TrendingUp,
  Users,
  Lightbulb,
  Search,
  Filter,
  ChevronRight,
  ChevronDown,
  Play,
  Pause,
  RotateCcw,
  ThumbsUp,
  ThumbsDown,
  Copy,
  Eye,
  History,
  Brain,
  Cpu,
  Activity,
  Award,
  Star,
  Shield,
  Hash,
  Tag,
  Layers,
  GitBranch,
  Timer,
  X,
  Plus,
  Image as ImageIcon
} from 'lucide-react'

// 工单类型配置
const orderCategories = [
  { id: 'safety', name: '安全隐患', color: 'rose', icon: '🚨', priority: '高' },
  { id: 'environment', name: '环境卫生', color: 'emerald', icon: '🗑️', priority: '中' },
  { id: 'facility', name: '设施损坏', color: 'amber', icon: '🔧', priority: '中' },
  { id: 'noise', name: '噪音扰民', color: 'purple', icon: '🔊', priority: '低' },
  { id: 'parking', name: '违规停车', color: 'blue', icon: '🚗', priority: '低' },
  { id: 'other', name: '其他问题', color: 'slate', icon: '📋', priority: '低' },
]

// 网格员数据
const gridWorkers = [
  { id: 1, name: '王明华', avatar: '王', grid: 'A区-01', skills: ['安全', '设施'], workload: 3, rating: 4.8, distance: '0.5km' },
  { id: 2, name: '李晓红', avatar: '李', grid: 'A区-02', skills: ['环境', '调解'], workload: 5, rating: 4.9, distance: '0.8km' },
  { id: 3, name: '张建国', avatar: '张', grid: 'B区-01', skills: ['安全', '巡查'], workload: 2, rating: 4.7, distance: '1.2km' },
]

// 相似案例
const similarCases = [
  { 
    id: 'WO2025120801', 
    title: '消防通道堵塞', 
    similarity: 95, 
    resolution: '联系物业清理，张贴警示标识',
    time: '2.5小时',
    result: 'success'
  },
  { 
    id: 'WO2025121502', 
    title: '小区门口车辆乱停', 
    similarity: 82, 
    resolution: '现场劝导+联系交警协助',
    time: '1.8小时',
    result: 'success'
  },
  { 
    id: 'WO2025122003', 
    title: '地下车库通道被占', 
    similarity: 78, 
    resolution: '物业协调+业主沟通',
    time: '3.2小时',
    result: 'success'
  },
]

// AI分析阶段
type AnalysisStage = 'idle' | 'analyzing' | 'classifying' | 'prioritizing' | 'matching' | 'assigning' | 'complete'

export default function AIOrdersPage() {
  const { addToast } = useToast()
  const [inputText, setInputText] = React.useState('')
  const [isRecording, setIsRecording] = React.useState(false)
  const [analysisStage, setAnalysisStage] = React.useState<AnalysisStage>('idle')
  const [showResult, setShowResult] = React.useState(false)
  const [selectedWorker, setSelectedWorker] = React.useState<number | null>(null)
  const [aiResult, setAiResult] = React.useState<{
    category: typeof orderCategories[0] | null
    priority: string
    confidence: number
    keywords: string[]
    location: string
    suggestedResponse: string
    estimatedTime: string
  }>({
    category: null,
    priority: '',
    confidence: 0,
    keywords: [],
    location: '',
    suggestedResponse: '',
    estimatedTime: ''
  })

  // AI分析流程
  const runAIAnalysis = async () => {
    if (!inputText.trim()) {
      addToast({ type: 'error', title: '请输入问题描述', message: '' })
      return
    }

    setShowResult(false)
    setSelectedWorker(null)
    
    // Stage 1: 分析中
    setAnalysisStage('analyzing')
    await new Promise(r => setTimeout(r, 800))
    
    // Stage 2: 分类
    setAnalysisStage('classifying')
    await new Promise(r => setTimeout(r, 600))
    
    // Stage 3: 优先级
    setAnalysisStage('prioritizing')
    await new Promise(r => setTimeout(r, 500))
    
    // Stage 4: 匹配案例
    setAnalysisStage('matching')
    await new Promise(r => setTimeout(r, 700))
    
    // Stage 5: 分配
    setAnalysisStage('assigning')
    await new Promise(r => setTimeout(r, 600))
    
    // 完成
    setAnalysisStage('complete')
    
    // 根据输入内容智能分类
    let category = orderCategories[5] // 默认其他
    let priority = '中'
    let confidence = 85
    let keywords: string[] = []
    let location = '幸福街道建设路15号'
    let suggestedResponse = ''
    let estimatedTime = '2-4小时'

    const text = inputText.toLowerCase()
    
    if (text.includes('消防') || text.includes('火灾') || text.includes('堵塞') || text.includes('安全')) {
      category = orderCategories[0] // 安全隐患
      priority = '紧急'
      confidence = 96
      keywords = ['消防通道', '安全隐患', '堵塞']
      suggestedResponse = `【处理建议】
1. 立即前往现场核实情况
2. 对占用消防通道的车辆进行拍照取证
3. 联系车主移车，必要时通知交警协助
4. 张贴"禁止占用消防通道"警示标识
5. 向物业反馈，加强日常巡查

【话术参考】
"您好，您的车辆占用了消防通道，存在安全隐患。请您尽快移车，感谢配合。"`
      estimatedTime = '1-2小时'
    } else if (text.includes('垃圾') || text.includes('卫生') || text.includes('清理')) {
      category = orderCategories[1] // 环境卫生
      priority = '中'
      confidence = 92
      keywords = ['环境卫生', '垃圾清理']
      suggestedResponse = `【处理建议】
1. 前往现场确认垃圾堆放情况
2. 拍照记录现场
3. 联系保洁人员进行清理
4. 排查垃圾来源，进行宣传教育

【预防措施】
增设垃圾分类指示牌，加强宣传`
      estimatedTime = '2-3小时'
    } else if (text.includes('路灯') || text.includes('损坏') || text.includes('维修')) {
      category = orderCategories[2] // 设施损坏
      priority = '中'
      confidence = 89
      keywords = ['设施维修', '路灯损坏']
      suggestedResponse = `【处理建议】
1. 现场勘察损坏情况
2. 设置安全警示标识
3. 联系维修部门报修
4. 跟踪维修进度

【安全提示】
夜间设置临时照明或反光标识`
      estimatedTime = '24-48小时'
    } else if (text.includes('噪音') || text.includes('吵') || text.includes('装修')) {
      category = orderCategories[3] // 噪音扰民
      priority = '低'
      confidence = 88
      keywords = ['噪音扰民', '邻里纠纷']
      suggestedResponse = `【处理建议】
1. 了解噪音来源和时段
2. 与噪音制造方沟通协调
3. 告知相关法规和小区规定
4. 必要时进行调解

【法规提示】
装修时间：工作日8:00-12:00, 14:00-18:00`
      estimatedTime = '1-2小时'
    } else if (text.includes('停车') || text.includes('车') || text.includes('占道')) {
      category = orderCategories[4] // 违规停车
      priority = '低'
      confidence = 91
      keywords = ['违规停车', '占道']
      suggestedResponse = `【处理建议】
1. 现场核实停车情况
2. 拍照取证
3. 查找车主联系方式
4. 联系车主移车
5. 必要时联系交警处理

【处理时限】
一般情况30分钟内联系车主`
      estimatedTime = '0.5-1小时'
    } else {
      suggestedResponse = `【处理建议】
1. 前往现场了解具体情况
2. 记录问题详情
3. 根据实际情况采取相应措施
4. 及时反馈处理结果`
    }

    setAiResult({
      category,
      priority,
      confidence,
      keywords,
      location,
      suggestedResponse,
      estimatedTime
    })
    setShowResult(true)
    setSelectedWorker(1) // 默认推荐第一个
    
    addToast({ type: 'success', title: 'AI分析完成', message: '已生成智能处理建议' })
  }

  const handleVoiceInput = () => {
    setIsRecording(!isRecording)
    if (!isRecording) {
      addToast({ type: 'info', title: '语音录入已开启', message: '请开始描述问题...' })
      setTimeout(() => {
        setIsRecording(false)
        setInputText('建设路15号小区消防通道被多辆私家车占用，存在严重安全隐患，请尽快处理')
        addToast({ type: 'success', title: '语音识别完成', message: '' })
      }, 3000)
    }
  }

  const handleCreateOrder = () => {
    if (!aiResult.category || !selectedWorker) {
      addToast({ type: 'error', title: '请完成AI分析并选择处理人', message: '' })
      return
    }
    addToast({ 
      type: 'success', 
      title: '工单创建成功', 
      message: `已派发给 ${gridWorkers.find(w => w.id === selectedWorker)?.name}` 
    })
    // 重置
    setInputText('')
    setShowResult(false)
    setAnalysisStage('idle')
    setSelectedWorker(null)
  }

  const getStageStatus = (stage: AnalysisStage) => {
    const stages: AnalysisStage[] = ['analyzing', 'classifying', 'prioritizing', 'matching', 'assigning', 'complete']
    const currentIndex = stages.indexOf(analysisStage)
    const stageIndex = stages.indexOf(stage)
    
    if (analysisStage === 'idle') return 'pending'
    if (stageIndex < currentIndex) return 'complete'
    if (stageIndex === currentIndex) return 'active'
    return 'pending'
  }

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case '紧急': return 'bg-rose-500'
      case '高': return 'bg-orange-500'
      case '中': return 'bg-amber-500'
      case '低': return 'bg-emerald-500'
      default: return 'bg-slate-500'
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-cyan-50/20 to-teal-50/10">
      <Sidebar />
      
      <main className="ml-64 min-h-screen">
        {/* Header */}
        <header className="sticky top-0 z-40 bg-white/80 backdrop-blur-md border-b border-slate-200/60">
          <div className="px-8 py-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="relative">
                  <div className="h-12 w-12 rounded-2xl bg-gradient-to-br from-cyan-500 via-teal-500 to-emerald-500 flex items-center justify-center shadow-lg shadow-cyan-500/25">
                    <Brain className="h-6 w-6 text-white" />
                  </div>
                  <div className="absolute -bottom-1 -right-1 h-4 w-4 rounded-full bg-emerald-400 border-2 border-white flex items-center justify-center">
                    <Zap className="h-2.5 w-2.5 text-white" />
                  </div>
                </div>
                <div>
                  <h1 className="text-xl font-bold text-slate-900">AI 智能工单</h1>
                  <p className="text-sm text-slate-500">智能分类 · 自动派发 · 高效处理</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-50 border border-emerald-200">
                  <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></div>
                  <span className="text-xs font-medium text-emerald-700">AI引擎运行中</span>
                </div>
                <Button variant="outline" size="sm">
                  <History className="h-4 w-4 mr-2" />
                  历史记录
                </Button>
              </div>
            </div>
          </div>
        </header>

        <div className="p-8">
          <div className="grid grid-cols-3 gap-6">
            {/* 左侧：输入区域 */}
            <div className="col-span-2 space-y-6">
              {/* 问题输入卡片 */}
              <Card className="overflow-hidden">
                <CardHeader className="bg-gradient-to-r from-cyan-500 to-teal-500 text-white pb-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="p-2 rounded-lg bg-white/20">
                        <FileText className="h-5 w-5" />
                      </div>
                      <div>
                        <CardTitle className="text-lg text-white">问题描述</CardTitle>
                        <p className="text-sm text-white/80 mt-0.5">输入或语音描述问题，AI将自动分析处理</p>
                      </div>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="p-6">
                  <div className="space-y-4">
                    <div className="relative">
                      <textarea
                        value={inputText}
                        onChange={(e) => setInputText(e.target.value)}
                        placeholder="请描述遇到的问题，例如：建设路15号消防通道被车辆占用..."
                        rows={4}
                        className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50/50 text-sm resize-none focus:outline-none focus:ring-2 focus:ring-cyan-500/20 focus:border-cyan-400 transition-all"
                      />
                      <div className="absolute bottom-3 right-3 flex items-center gap-2">
                        <button
                          onClick={handleVoiceInput}
                          className={`p-2 rounded-lg transition-all ${
                            isRecording
                              ? 'bg-rose-500 text-white animate-pulse'
                              : 'bg-slate-100 text-slate-500 hover:bg-slate-200'
                          }`}
                        >
                          <Mic className="h-4 w-4" />
                        </button>
                        <button className="p-2 rounded-lg bg-slate-100 text-slate-500 hover:bg-slate-200 transition-all">
                          <Camera className="h-4 w-4" />
                        </button>
                      </div>
                    </div>

                    {/* 快捷模板 */}
                    <div className="flex flex-wrap gap-2">
                      <span className="text-xs text-slate-400">快捷模板：</span>
                      {['消防通道堵塞', '垃圾未清理', '路灯损坏', '噪音扰民', '违规停车'].map((text) => (
                        <button
                          key={text}
                          onClick={() => setInputText(text + '，请尽快处理')}
                          className="px-3 py-1 rounded-full bg-slate-100 text-xs text-slate-600 hover:bg-cyan-50 hover:text-cyan-600 transition-colors"
                        >
                          {text}
                        </button>
                      ))}
                    </div>

                    <Button
                      onClick={runAIAnalysis}
                      disabled={analysisStage !== 'idle' && analysisStage !== 'complete'}
                      className="w-full bg-gradient-to-r from-cyan-500 to-teal-500 hover:from-cyan-600 hover:to-teal-600"
                    >
                      <Sparkles className="h-4 w-4 mr-2" />
                      {analysisStage === 'idle' || analysisStage === 'complete' ? 'AI 智能分析' : '分析中...'}
                    </Button>
                  </div>
                </CardContent>
              </Card>

              {/* AI分析进度 */}
              {analysisStage !== 'idle' && (
                <Card>
                  <CardHeader className="pb-2">
                    <div className="flex items-center gap-2">
                      <Cpu className="h-5 w-5 text-cyan-500" />
                      <CardTitle className="text-base">AI 分析进度</CardTitle>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      {[
                        { stage: 'analyzing' as AnalysisStage, label: '语义理解', desc: '分析问题内容和关键信息' },
                        { stage: 'classifying' as AnalysisStage, label: '智能分类', desc: '识别问题类型和所属类别' },
                        { stage: 'prioritizing' as AnalysisStage, label: '优先级评估', desc: '评估紧急程度和处理优先级' },
                        { stage: 'matching' as AnalysisStage, label: '案例匹配', desc: '查找相似历史案例和解决方案' },
                        { stage: 'assigning' as AnalysisStage, label: '智能派发', desc: '匹配最佳处理人员' },
                      ].map((item, idx) => {
                        const status = getStageStatus(item.stage)
                        return (
                          <div key={item.stage} className="flex items-center gap-4">
                            <div className={`w-8 h-8 rounded-full flex items-center justify-center transition-all ${
                              status === 'complete' ? 'bg-emerald-500 text-white' :
                              status === 'active' ? 'bg-cyan-500 text-white animate-pulse' :
                              'bg-slate-100 text-slate-400'
                            }`}>
                              {status === 'complete' ? (
                                <CheckCircle className="h-4 w-4" />
                              ) : status === 'active' ? (
                                <Activity className="h-4 w-4 animate-spin" />
                              ) : (
                                <span className="text-xs font-medium">{idx + 1}</span>
                              )}
                            </div>
                            <div className="flex-1">
                              <div className="flex items-center justify-between">
                                <span className={`text-sm font-medium ${status === 'pending' ? 'text-slate-400' : 'text-slate-700'}`}>
                                  {item.label}
                                </span>
                                {status === 'complete' && (
                                  <span className="text-xs text-emerald-600">完成</span>
                                )}
                                {status === 'active' && (
                                  <span className="text-xs text-cyan-600">处理中...</span>
                                )}
                              </div>
                              <p className="text-xs text-slate-400 mt-0.5">{item.desc}</p>
                            </div>
                          </div>
                        )
                      })}
                    </div>
                  </CardContent>
                </Card>
              )}

              {/* AI分析结果 */}
              {showResult && aiResult.category && (
                <Card className="border-cyan-200 bg-gradient-to-br from-white to-cyan-50/30">
                  <CardHeader className="pb-2">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <Sparkles className="h-5 w-5 text-cyan-500" />
                        <CardTitle className="text-base">AI 分析结果</CardTitle>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="text-xs text-slate-500">置信度</span>
                        <span className="px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-700 text-xs font-bold">
                          {aiResult.confidence}%
                        </span>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    {/* 分类和优先级 */}
                    <div className="grid grid-cols-3 gap-4">
                      <div className="p-4 rounded-xl bg-white border border-slate-100">
                        <div className="text-xs text-slate-500 mb-2">问题分类</div>
                        <div className="flex items-center gap-2">
                          <span className="text-2xl">{aiResult.category.icon}</span>
                          <span className="text-sm font-semibold text-slate-900">{aiResult.category.name}</span>
                        </div>
                      </div>
                      <div className="p-4 rounded-xl bg-white border border-slate-100">
                        <div className="text-xs text-slate-500 mb-2">优先级</div>
                        <div className="flex items-center gap-2">
                          <span className={`w-3 h-3 rounded-full ${getPriorityColor(aiResult.priority)}`}></span>
                          <span className="text-sm font-semibold text-slate-900">{aiResult.priority}</span>
                        </div>
                      </div>
                      <div className="p-4 rounded-xl bg-white border border-slate-100">
                        <div className="text-xs text-slate-500 mb-2">预计处理时间</div>
                        <div className="flex items-center gap-2">
                          <Timer className="h-4 w-4 text-slate-400" />
                          <span className="text-sm font-semibold text-slate-900">{aiResult.estimatedTime}</span>
                        </div>
                      </div>
                    </div>

                    {/* 关键词 */}
                    <div>
                      <div className="text-xs text-slate-500 mb-2">识别关键词</div>
                      <div className="flex flex-wrap gap-2">
                        {aiResult.keywords.map((keyword, idx) => (
                          <span key={idx} className="px-3 py-1 rounded-full bg-cyan-100 text-cyan-700 text-xs font-medium">
                            <Tag className="h-3 w-3 inline mr-1" />
                            {keyword}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* AI建议 */}
                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <div className="text-xs text-slate-500">AI 处理建议</div>
                        <button 
                          onClick={() => {
                            navigator.clipboard.writeText(aiResult.suggestedResponse)
                            addToast({ type: 'success', title: '已复制到剪贴板', message: '' })
                          }}
                          className="text-xs text-cyan-600 hover:text-cyan-700 flex items-center gap-1"
                        >
                          <Copy className="h-3 w-3" />
                          复制
                        </button>
                      </div>
                      <div className="p-4 rounded-xl bg-slate-900 text-white">
                        <pre className="text-sm whitespace-pre-wrap font-sans leading-relaxed">
                          {aiResult.suggestedResponse}
                        </pre>
                      </div>
                    </div>

                    {/* 派发选择 */}
                    <div>
                      <div className="text-xs text-slate-500 mb-3">智能推荐处理人（按匹配度排序）</div>
                      <div className="space-y-2">
                        {gridWorkers.map((worker, idx) => (
                          <div
                            key={worker.id}
                            onClick={() => setSelectedWorker(worker.id)}
                            className={`p-4 rounded-xl border-2 cursor-pointer transition-all ${
                              selectedWorker === worker.id
                                ? 'border-cyan-500 bg-cyan-50'
                                : 'border-slate-100 bg-white hover:border-cyan-200'
                            }`}
                          >
                            <div className="flex items-center justify-between">
                              <div className="flex items-center gap-3">
                                <div className="relative">
                                  <div className={`h-10 w-10 rounded-full flex items-center justify-center text-sm font-bold text-white ${
                                    idx === 0 ? 'bg-gradient-to-br from-cyan-500 to-teal-500' :
                                    idx === 1 ? 'bg-gradient-to-br from-blue-500 to-indigo-500' :
                                    'bg-gradient-to-br from-slate-500 to-slate-600'
                                  }`}>
                                    {worker.avatar}
                                  </div>
                                  {idx === 0 && (
                                    <div className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-amber-400 flex items-center justify-center">
                                      <Award className="h-3 w-3 text-white" />
                                    </div>
                                  )}
                                </div>
                                <div>
                                  <div className="flex items-center gap-2">
                                    <span className="text-sm font-semibold text-slate-900">{worker.name}</span>
                                    {idx === 0 && (
                                      <span className="px-1.5 py-0.5 rounded bg-amber-100 text-amber-700 text-xs">最佳匹配</span>
                                    )}
                                  </div>
                                  <div className="flex items-center gap-3 mt-1 text-xs text-slate-500">
                                    <span className="flex items-center gap-1">
                                      <MapPin className="h-3 w-3" />
                                      {worker.grid}
                                    </span>
                                    <span className="flex items-center gap-1">
                                      <Star className="h-3 w-3 text-amber-400" />
                                      {worker.rating}
                                    </span>
                                    <span>距离 {worker.distance}</span>
                                  </div>
                                </div>
                              </div>
                              <div className="text-right">
                                <div className="text-xs text-slate-500">当前工单</div>
                                <div className="text-lg font-bold text-slate-900">{worker.workload}</div>
                              </div>
                            </div>
                            <div className="flex gap-2 mt-3">
                              {worker.skills.map((skill) => (
                                <span key={skill} className="px-2 py-0.5 rounded bg-slate-100 text-xs text-slate-600">
                                  {skill}
                                </span>
                              ))}
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* 创建工单按钮 */}
                    <Button onClick={handleCreateOrder} className="w-full bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-600 hover:to-teal-600">
                      <Send className="h-4 w-4 mr-2" />
                      确认创建并派发工单
                    </Button>
                  </CardContent>
                </Card>
              )}
            </div>

            {/* 右侧：相似案例和统计 */}
            <div className="space-y-6">
              {/* AI能力统计 */}
              <Card>
                <CardHeader className="pb-2">
                  <div className="flex items-center gap-2">
                    <Activity className="h-5 w-5 text-emerald-500" />
                    <CardTitle className="text-base">今日AI处理</CardTitle>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-2 gap-3">
                    <div className="p-3 rounded-xl bg-gradient-to-br from-cyan-50 to-teal-50 border border-cyan-100">
                      <div className="text-2xl font-bold text-cyan-600">156</div>
                      <div className="text-xs text-slate-500">智能分类</div>
                    </div>
                    <div className="p-3 rounded-xl bg-gradient-to-br from-emerald-50 to-teal-50 border border-emerald-100">
                      <div className="text-2xl font-bold text-emerald-600">142</div>
                      <div className="text-xs text-slate-500">自动派发</div>
                    </div>
                    <div className="p-3 rounded-xl bg-gradient-to-br from-amber-50 to-orange-50 border border-amber-100">
                      <div className="text-2xl font-bold text-amber-600">96.8%</div>
                      <div className="text-xs text-slate-500">准确率</div>
                    </div>
                    <div className="p-3 rounded-xl bg-gradient-to-br from-purple-50 to-pink-50 border border-purple-100">
                      <div className="text-2xl font-bold text-purple-600">2.1h</div>
                      <div className="text-xs text-slate-500">平均处理时间</div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* 相似案例 */}
              <Card>
                <CardHeader className="pb-2">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <GitBranch className="h-5 w-5 text-purple-500" />
                      <CardTitle className="text-base">相似历史案例</CardTitle>
                    </div>
                    <Button variant="ghost" size="sm" className="text-xs">
                      更多 <ChevronRight className="h-3 w-3 ml-1" />
                    </Button>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {similarCases.map((item) => (
                      <div 
                        key={item.id}
                        className="p-3 rounded-xl bg-slate-50 border border-slate-100 hover:border-purple-200 cursor-pointer transition-colors"
                      >
                        <div className="flex items-start justify-between mb-2">
                          <div>
                            <div className="text-sm font-medium text-slate-900">{item.title}</div>
                            <div className="text-xs text-slate-400 mt-0.5">{item.id}</div>
                          </div>
                          <div className="flex items-center gap-1">
                            <span className="px-2 py-0.5 rounded-full bg-purple-100 text-purple-700 text-xs font-bold">
                              {item.similarity}% 相似
                            </span>
                          </div>
                        </div>
                        <div className="text-xs text-slate-600 mb-2">
                          <span className="text-slate-400">解决方案：</span>{item.resolution}
                        </div>
                        <div className="flex items-center justify-between text-xs">
                          <span className="flex items-center gap-1 text-slate-400">
                            <Clock className="h-3 w-3" />
                            处理时长 {item.time}
                          </span>
                          <span className="flex items-center gap-1 text-emerald-600">
                            <CheckCircle className="h-3 w-3" />
                            已解决
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* AI能力说明 */}
              <Card className="bg-gradient-to-br from-slate-900 to-slate-800">
                <CardContent className="p-5">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="p-2 rounded-lg bg-gradient-to-br from-cyan-400 to-teal-400">
                      <Brain className="h-5 w-5 text-white" />
                    </div>
                    <div>
                      <h4 className="text-sm font-semibold text-white">AI智能工单能力</h4>
                      <p className="text-xs text-slate-400">基于NLP和机器学习</p>
                    </div>
                  </div>
                  <div className="space-y-3">
                    {[
                      { icon: <Layers className="h-4 w-4" />, label: '多维度语义理解', desc: '准确识别问题类型' },
                      { icon: <Target className="h-4 w-4" />, label: '智能优先级判断', desc: '自动评估紧急程度' },
                      { icon: <Users className="h-4 w-4" />, label: '最优人员匹配', desc: '综合技能、距离、负载' },
                      { icon: <Lightbulb className="h-4 w-4" />, label: '解决方案推荐', desc: '基于历史案例学习' },
                    ].map((item, idx) => (
                      <div key={idx} className="flex items-start gap-3">
                        <div className="p-1.5 rounded bg-white/10 text-cyan-400">
                          {item.icon}
                        </div>
                        <div>
                          <div className="text-sm text-white">{item.label}</div>
                          <div className="text-xs text-slate-400">{item.desc}</div>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
