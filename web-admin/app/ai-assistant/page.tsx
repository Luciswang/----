'use client'

import * as React from 'react'
import { Sidebar } from '@/components/sidebar'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { useToast } from '@/components/ui/toast'
import { 
  Send, 
  Mic, 
  MicOff,
  Sparkles,
  Bot,
  User,
  CreditCard,
  FileText,
  AlertTriangle,
  TrendingUp,
  Search,
  Zap,
  MessageSquare,
  Volume2,
  Copy,
  ThumbsUp,
  ThumbsDown,
  RefreshCw,
  ChevronRight,
  Star,
  Shield,
  Clock,
  CheckCircle,
  Lightbulb,
  HelpCircle,
  BarChart3,
  Users,
  MapPin
} from 'lucide-react'

// AI对话消息类型
interface Message {
  id: string
  role: 'user' | 'assistant'
  content: string
  timestamp: Date
  actions?: { label: string; action: string }[]
}

// 快捷指令
const quickActions = [
  { 
    id: 'credit-query', 
    icon: <CreditCard className="h-5 w-5" />, 
    label: '信用查询', 
    prompt: '帮我查询张三的信用档案',
    color: 'from-blue-500 to-cyan-500'
  },
  { 
    id: 'report-issue', 
    icon: <AlertTriangle className="h-5 w-5" />, 
    label: '问题上报', 
    prompt: '我要上报一个社区安全隐患',
    color: 'from-orange-500 to-amber-500'
  },
  { 
    id: 'score-analysis', 
    icon: <TrendingUp className="h-5 w-5" />, 
    label: '评分分析', 
    prompt: '分析本月社区信用评分趋势',
    color: 'from-emerald-500 to-teal-500'
  },
  { 
    id: 'generate-report', 
    icon: <FileText className="h-5 w-5" />, 
    label: '生成报告', 
    prompt: '生成本周社区治理工作报告',
    color: 'from-purple-500 to-pink-500'
  },
]

// 智能建议
const suggestions = [
  { icon: <Lightbulb className="h-4 w-4" />, text: '有 3 位居民信用分即将到期预警' },
  { icon: <Clock className="h-4 w-4" />, text: '今日有 5 个工单待处理' },
  { icon: <Users className="h-4 w-4" />, text: '本周社区活动参与率提升 12%' },
]

// 模拟AI响应
const aiResponses: Record<string, string> = {
  '信用查询': `好的，我来帮您查询张三的信用档案。

**居民信用档案**
- 姓名：张三
- 信用评分：785分 (AA级)
- 评分趋势：↑ 较上月提升 12 分
- 信用等级：良好

**近期信用事件**
✅ 参与社区志愿服务 +15分
✅ 按时缴纳物业费 +5分
✅ 邻里互助好评 +10分

**AI建议**
该居民信用状况良好，建议继续保持。可推荐参与更多社区活动以提升信用等级至AAA。`,

  '问题上报': `收到您的问题上报请求。请告诉我以下信息：

**问题类型**（请选择或描述）：
1. 🚧 安全隐患（消防、建筑等）
2. 🗑️ 环境卫生问题
3. 🔊 噪音扰民
4. 🚗 违规停车
5. 💡 设施损坏
6. 其他问题

**需要的信息**：
- 具体位置/地址
- 问题描述
- 是否紧急

您可以直接语音描述，我会帮您自动生成工单。`,

  '评分分析': `**本月社区信用评分分析报告**

📊 **总体趋势**
- 社区平均信用分：752分（↑2.3%）
- 优良率（A级以上）：89.2%
- 预警人数：7人（↓3人）

📈 **评分分布变化**
- AAA级（800+）：856人 → 892人 ↑4.2%
- AA级（700-799）：1142人 → 1156人 ↑1.2%
- A级（600-699）：543人 → 521人 ↓4.0%
- B级以下：315人 → 287人 ↓8.9%

🎯 **AI洞察**
1. 志愿服务参与度提升是主要加分因素
2. 物业缴费及时率达97.8%
3. 建议关注B区-02网格，该区域预警人数较多

是否需要我生成详细的PDF报告？`,

  '生成报告': `**社区治理工作周报**
2026年1月13日 - 1月19日

📋 **工单处理情况**
- 本周新增工单：156件
- 已完成：142件（完成率91.0%）
- 平均处理时长：4.2小时
- 居民满意度：96.8%

👥 **网格员工作统计**
- 在岗人数：28人
- 巡查覆盖率：100%
- 优秀网格员：李晓红（完成率98%）

🏆 **信用管理成效**
- 新增信用档案：89份
- 信用修复成功：12人
- 红榜新增：8人

💡 **AI建议**
1. 建设路片区工单集中，建议增派人手
2. 周末巡查频次可适当提高
3. 建议表彰本周优秀网格员

报告已生成，是否发送至相关负责人？`,

  'default': `您好！我是信用社区AI助手 🤖

我可以帮您：
• 📊 查询信用档案和评分
• 📝 智能生成工单和报告
• 🔍 分析社区数据趋势
• 💡 提供治理建议

请问有什么可以帮您的？`
}

export default function AIAssistantPage() {
  const { addToast } = useToast()
  const [messages, setMessages] = React.useState<Message[]>([
    {
      id: '1',
      role: 'assistant',
      content: aiResponses['default'],
      timestamp: new Date(),
    }
  ])
  const [inputValue, setInputValue] = React.useState('')
  const [isRecording, setIsRecording] = React.useState(false)
  const [isTyping, setIsTyping] = React.useState(false)
  const messagesEndRef = React.useRef<HTMLDivElement>(null)
  const inputRef = React.useRef<HTMLTextAreaElement>(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  React.useEffect(() => {
    scrollToBottom()
  }, [messages])

  const handleSend = async (text?: string) => {
    const messageText = text || inputValue.trim()
    if (!messageText) return

    // 添加用户消息
    const userMessage: Message = {
      id: Date.now().toString(),
      role: 'user',
      content: messageText,
      timestamp: new Date(),
    }
    setMessages(prev => [...prev, userMessage])
    setInputValue('')
    setIsTyping(true)

    // 模拟AI思考延迟
    await new Promise(resolve => setTimeout(resolve, 1000 + Math.random() * 1000))

    // 生成AI响应
    let responseKey = 'default'
    if (messageText.includes('信用') && messageText.includes('查询')) responseKey = '信用查询'
    else if (messageText.includes('上报') || messageText.includes('问题')) responseKey = '问题上报'
    else if (messageText.includes('分析') || messageText.includes('趋势')) responseKey = '评分分析'
    else if (messageText.includes('报告') || messageText.includes('生成')) responseKey = '生成报告'

    const aiMessage: Message = {
      id: (Date.now() + 1).toString(),
      role: 'assistant',
      content: aiResponses[responseKey],
      timestamp: new Date(),
      actions: responseKey === '生成报告' 
        ? [{ label: '下载PDF', action: 'download' }, { label: '发送邮件', action: 'email' }]
        : responseKey === '评分分析'
        ? [{ label: '查看详情', action: 'detail' }, { label: '导出数据', action: 'export' }]
        : undefined
    }
    
    setIsTyping(false)
    setMessages(prev => [...prev, aiMessage])
  }

  const handleVoiceToggle = () => {
    setIsRecording(!isRecording)
    if (!isRecording) {
      addToast({
        type: 'info',
        title: '语音录入已开启',
        message: '请开始说话，AI将自动转录您的语音...'
      })
      // 模拟语音识别
      setTimeout(() => {
        setIsRecording(false)
        setInputValue('帮我查询王建国的信用档案')
        addToast({
          type: 'success',
          title: '语音识别完成',
          message: '已将语音转换为文字'
        })
      }, 3000)
    } else {
      addToast({
        type: 'info',
        title: '语音录入已关闭',
        message: ''
      })
    }
  }

  const handleQuickAction = (action: typeof quickActions[0]) => {
    handleSend(action.prompt)
  }

  const handleCopy = (content: string) => {
    navigator.clipboard.writeText(content)
    addToast({
      type: 'success',
      title: '已复制到剪贴板',
      message: ''
    })
  }

  const handleFeedback = (type: 'up' | 'down') => {
    addToast({
      type: 'success',
      title: type === 'up' ? '感谢您的认可' : '感谢您的反馈',
      message: type === 'down' ? '我们会继续改进AI回复质量' : ''
    })
  }

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSend()
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-indigo-50/30 to-purple-50/20">
      <Sidebar />
      
      <main className="ml-64 min-h-screen flex">
        {/* 主聊天区域 */}
        <div className="flex-1 flex flex-col">
          {/* Header */}
          <header className="sticky top-0 z-40 bg-white/80 backdrop-blur-md border-b border-slate-200/60">
            <div className="px-8 py-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="relative">
                    <div className="h-12 w-12 rounded-2xl bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 flex items-center justify-center shadow-lg shadow-indigo-500/25">
                      <Sparkles className="h-6 w-6 text-white" />
                    </div>
                    <div className="absolute -bottom-1 -right-1 h-4 w-4 rounded-full bg-emerald-400 border-2 border-white"></div>
                  </div>
                  <div>
                    <h1 className="text-xl font-bold text-slate-900">AI 智能助手</h1>
                    <p className="text-sm text-slate-500">信用社区智能问答 · 随时为您服务</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Button variant="outline" size="sm" onClick={() => setMessages([{
                    id: '1',
                    role: 'assistant',
                    content: aiResponses['default'],
                    timestamp: new Date(),
                  }])}>
                    <RefreshCw className="h-4 w-4 mr-2" />
                    新对话
                  </Button>
                </div>
              </div>
            </div>
          </header>

          {/* 消息区域 */}
          <div className="flex-1 overflow-y-auto px-8 py-6">
            <div className="max-w-3xl mx-auto space-y-6">
              {messages.map((message) => (
                <div
                  key={message.id}
                  className={`flex gap-4 ${message.role === 'user' ? 'flex-row-reverse' : ''}`}
                >
                  {/* Avatar */}
                  <div className={`flex-shrink-0 h-10 w-10 rounded-xl flex items-center justify-center ${
                    message.role === 'assistant' 
                      ? 'bg-gradient-to-br from-indigo-500 to-purple-500 shadow-lg shadow-indigo-500/20' 
                      : 'bg-gradient-to-br from-slate-600 to-slate-700 shadow-lg shadow-slate-500/20'
                  }`}>
                    {message.role === 'assistant' ? (
                      <Bot className="h-5 w-5 text-white" />
                    ) : (
                      <User className="h-5 w-5 text-white" />
                    )}
                  </div>

                  {/* Message Content */}
                  <div className={`flex-1 max-w-[85%] ${message.role === 'user' ? 'text-right' : ''}`}>
                    <div className={`inline-block rounded-2xl px-5 py-4 ${
                      message.role === 'assistant'
                        ? 'bg-white border border-slate-200/80 shadow-sm text-left'
                        : 'bg-gradient-to-r from-indigo-500 to-purple-500 text-white text-left'
                    }`}>
                      <div className={`text-sm leading-relaxed whitespace-pre-wrap ${
                        message.role === 'assistant' ? 'text-slate-700' : 'text-white'
                      }`}>
                        {message.content}
                      </div>
                      
                      {/* Action Buttons */}
                      {message.actions && message.actions.length > 0 && (
                        <div className="flex gap-2 mt-4 pt-4 border-t border-slate-100">
                          {message.actions.map((action, idx) => (
                            <Button
                              key={idx}
                              size="sm"
                              variant="outline"
                              className="text-xs"
                              onClick={() => addToast({ type: 'success', title: `${action.label}`, message: '操作已执行' })}
                            >
                              {action.label}
                            </Button>
                          ))}
                        </div>
                      )}
                    </div>

                    {/* Message Actions */}
                    {message.role === 'assistant' && (
                      <div className="flex items-center gap-1 mt-2 opacity-0 hover:opacity-100 transition-opacity">
                        <button
                          onClick={() => handleCopy(message.content)}
                          className="p-1.5 rounded-lg hover:bg-slate-100 text-slate-400 hover:text-slate-600 transition-colors"
                        >
                          <Copy className="h-3.5 w-3.5" />
                        </button>
                        <button
                          onClick={() => handleFeedback('up')}
                          className="p-1.5 rounded-lg hover:bg-slate-100 text-slate-400 hover:text-emerald-500 transition-colors"
                        >
                          <ThumbsUp className="h-3.5 w-3.5" />
                        </button>
                        <button
                          onClick={() => handleFeedback('down')}
                          className="p-1.5 rounded-lg hover:bg-slate-100 text-slate-400 hover:text-rose-500 transition-colors"
                        >
                          <ThumbsDown className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    )}

                    <div className={`text-xs text-slate-400 mt-1 ${message.role === 'user' ? 'text-right' : ''}`}>
                      {message.timestamp.toLocaleTimeString('zh-CN', { hour: '2-digit', minute: '2-digit' })}
                    </div>
                  </div>
                </div>
              ))}

              {/* Typing Indicator */}
              {isTyping && (
                <div className="flex gap-4">
                  <div className="flex-shrink-0 h-10 w-10 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-500 flex items-center justify-center shadow-lg shadow-indigo-500/20">
                    <Bot className="h-5 w-5 text-white" />
                  </div>
                  <div className="bg-white border border-slate-200/80 rounded-2xl px-5 py-4 shadow-sm">
                    <div className="flex items-center gap-1">
                      <div className="w-2 h-2 bg-indigo-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></div>
                      <div className="w-2 h-2 bg-indigo-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></div>
                      <div className="w-2 h-2 bg-indigo-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></div>
                    </div>
                  </div>
                </div>
              )}

              <div ref={messagesEndRef} />
            </div>
          </div>

          {/* 输入区域 */}
          <div className="sticky bottom-0 bg-white/80 backdrop-blur-md border-t border-slate-200/60 px-8 py-4">
            <div className="max-w-3xl mx-auto">
              {/* 快捷操作 */}
              <div className="flex gap-2 mb-4 overflow-x-auto pb-2">
                {quickActions.map((action) => (
                  <button
                    key={action.id}
                    onClick={() => handleQuickAction(action)}
                    className={`flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r ${action.color} text-white text-sm font-medium whitespace-nowrap shadow-sm hover:shadow-md transition-all hover:scale-105`}
                  >
                    {action.icon}
                    {action.label}
                  </button>
                ))}
              </div>

              {/* 输入框 */}
              <div className="relative">
                <textarea
                  ref={inputRef}
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  onKeyDown={handleKeyDown}
                  placeholder="输入问题，或点击上方快捷操作..."
                  rows={1}
                  className="w-full px-5 py-4 pr-28 rounded-2xl border border-slate-200 bg-white text-sm resize-none focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-400 transition-all"
                  style={{ minHeight: '56px', maxHeight: '120px' }}
                />
                <div className="absolute right-3 top-1/2 -translate-y-1/2 flex items-center gap-2">
                  <button
                    onClick={handleVoiceToggle}
                    className={`p-2.5 rounded-xl transition-all ${
                      isRecording 
                        ? 'bg-rose-500 text-white animate-pulse shadow-lg shadow-rose-500/30' 
                        : 'bg-slate-100 text-slate-500 hover:bg-slate-200'
                    }`}
                  >
                    {isRecording ? <MicOff className="h-5 w-5" /> : <Mic className="h-5 w-5" />}
                  </button>
                  <button
                    onClick={() => handleSend()}
                    disabled={!inputValue.trim()}
                    className="p-2.5 rounded-xl bg-gradient-to-r from-indigo-500 to-purple-500 text-white disabled:opacity-50 disabled:cursor-not-allowed hover:shadow-lg hover:shadow-indigo-500/30 transition-all"
                  >
                    <Send className="h-5 w-5" />
                  </button>
                </div>
              </div>

              <p className="text-xs text-center text-slate-400 mt-3">
                AI 助手基于社区数据提供智能分析，回复内容仅供参考
              </p>
            </div>
          </div>
        </div>

        {/* 右侧面板 */}
        <aside className="w-80 border-l border-slate-200/60 bg-white/50 backdrop-blur-sm p-6 hidden xl:block">
          {/* 智能提醒 */}
          <div className="mb-6">
            <h3 className="text-sm font-semibold text-slate-900 mb-3 flex items-center gap-2">
              <Zap className="h-4 w-4 text-amber-500" />
              智能提醒
            </h3>
            <div className="space-y-2">
              {suggestions.map((item, idx) => (
                <div 
                  key={idx}
                  className="flex items-start gap-3 p-3 rounded-xl bg-amber-50 border border-amber-100 cursor-pointer hover:bg-amber-100 transition-colors"
                  onClick={() => handleSend(`告诉我关于"${item.text}"的详情`)}
                >
                  <div className="text-amber-500 mt-0.5">{item.icon}</div>
                  <p className="text-sm text-amber-800">{item.text}</p>
                </div>
              ))}
            </div>
          </div>

          {/* AI能力 */}
          <div className="mb-6">
            <h3 className="text-sm font-semibold text-slate-900 mb-3 flex items-center gap-2">
              <Sparkles className="h-4 w-4 text-indigo-500" />
              AI 能力
            </h3>
            <div className="grid grid-cols-2 gap-2">
              {[
                { icon: <Search className="h-4 w-4" />, label: '智能检索' },
                { icon: <MessageSquare className="h-4 w-4" />, label: '自然对话' },
                { icon: <BarChart3 className="h-4 w-4" />, label: '数据分析' },
                { icon: <FileText className="h-4 w-4" />, label: '报告生成' },
                { icon: <Volume2 className="h-4 w-4" />, label: '语音识别' },
                { icon: <Shield className="h-4 w-4" />, label: '风险预警' },
              ].map((item, idx) => (
                <div 
                  key={idx}
                  className="flex items-center gap-2 p-2.5 rounded-lg bg-slate-50 text-slate-600 text-xs"
                >
                  <span className="text-indigo-500">{item.icon}</span>
                  {item.label}
                </div>
              ))}
            </div>
          </div>

          {/* 使用统计 */}
          <div className="mb-6">
            <h3 className="text-sm font-semibold text-slate-900 mb-3 flex items-center gap-2">
              <BarChart3 className="h-4 w-4 text-emerald-500" />
              今日使用
            </h3>
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-sm text-slate-600">对话次数</span>
                <span className="text-sm font-semibold text-slate-900">156 次</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-slate-600">生成报告</span>
                <span className="text-sm font-semibold text-slate-900">23 份</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-slate-600">语音转录</span>
                <span className="text-sm font-semibold text-slate-900">45 条</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-slate-600">满意度</span>
                <span className="text-sm font-semibold text-emerald-600">98.5%</span>
              </div>
            </div>
          </div>

          {/* 帮助 */}
          <div className="p-4 rounded-xl bg-gradient-to-br from-indigo-50 to-purple-50 border border-indigo-100">
            <div className="flex items-start gap-3">
              <div className="p-2 rounded-lg bg-indigo-100">
                <HelpCircle className="h-5 w-5 text-indigo-600" />
              </div>
              <div>
                <h4 className="text-sm font-medium text-slate-900">使用帮助</h4>
                <p className="text-xs text-slate-500 mt-1">了解AI助手的更多功能和使用技巧</p>
                <Button size="sm" variant="link" className="text-indigo-600 p-0 h-auto mt-2 text-xs">
                  查看教程 <ChevronRight className="h-3 w-3 ml-1" />
                </Button>
              </div>
            </div>
          </div>
        </aside>
      </main>
    </div>
  )
}
