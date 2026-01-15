'use client'

import * as React from "react"
import { useRouter } from "next/navigation"
import { cn } from "@/lib/utils"
import {
  ChevronLeft,
  Sparkles,
  Send,
  Mic,
  MicOff,
  Bot,
  User,
  Copy,
  ThumbsUp,
  Star,
  FileText,
  AlertCircle,
  CheckCircle
} from "lucide-react"

// 预设问题
const presetQuestions = [
  { id: 1, text: '查询我的信用分', icon: Star },
  { id: 2, text: '如何提升信用分？', icon: FileText },
  { id: 3, text: '举报问题流程', icon: AlertCircle },
  { id: 4, text: '积分兑换规则', icon: CheckCircle },
]

// AI回复模板
const aiResponses: Record<string, string> = {
  '查询我的信用分': `您好！已为您查询到信用信息：

📊 **当前信用分：752分**
📈 等级：优秀
📅 上次更新：2025-01-15

**近期信用变动：**
• +10分 参与社区志愿活动
• +5分 按时缴纳物业费
• +3分 邻里互助好评

您的信用状况非常良好，继续保持！有任何问题随时问我~`,
  '如何提升信用分？': `提升信用分的方式有很多，这里给您一些建议：

✅ **积极参与社区活动**
• 志愿服务 +10~20分/次
• 义务劳动 +5~15分/次

✅ **遵守社区规范**
• 按时缴纳物业费
• 不违规停车、不乱扔垃圾

✅ **邻里和谐相处**
• 帮助邻居获得好评
• 及时响应社区互助

✅ **积极上报问题**
• 发现问题及时上报 +2分/次
• 问题解决后确认 +1分/次

您目前752分已经很优秀了，继续保持即可！`,
  '举报问题流程': `问题上报流程很简单：

📱 **步骤一：拍照取证**
打开"问题上报"，拍摄现场照片

📝 **步骤二：描述问题**
简要说明问题类型和具体情况

📍 **步骤三：确认位置**
系统会自动定位，也可手动调整

✅ **步骤四：提交**
确认信息无误后提交

上报成功后，您可以在"我的-我的上报"中查看处理进度。问题解决后别忘了确认，可以获得积分奖励哦！`,
  'default': `您好！我是信用社区AI助手 🤖

我可以帮您：
• 查询信用分和积分
• 解答信用相关政策
• 指导问题上报流程
• 推荐社区活动

请问有什么可以帮您的？`
}

interface Message {
  id: string
  role: 'user' | 'assistant'
  content: string
  timestamp: Date
}

export default function AIPage() {
  const router = useRouter()
  const [messages, setMessages] = React.useState<Message[]>([
    {
      id: '1',
      role: 'assistant',
      content: aiResponses['default'],
      timestamp: new Date(),
    }
  ])
  const [input, setInput] = React.useState('')
  const [isRecording, setIsRecording] = React.useState(false)
  const [isTyping, setIsTyping] = React.useState(false)
  const messagesEndRef = React.useRef<HTMLDivElement>(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  React.useEffect(() => {
    scrollToBottom()
  }, [messages])

  const sendMessage = (text: string) => {
    if (!text.trim()) return

    // 添加用户消息
    const userMessage: Message = {
      id: Date.now().toString(),
      role: 'user',
      content: text,
      timestamp: new Date(),
    }
    setMessages(prev => [...prev, userMessage])
    setInput('')
    setIsTyping(true)

    // 模拟AI回复
    setTimeout(() => {
      const response = aiResponses[text] || aiResponses['default']
      const aiMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: response,
        timestamp: new Date(),
      }
      setMessages(prev => [...prev, aiMessage])
      setIsTyping(false)
    }, 1500)
  }

  const handlePresetClick = (text: string) => {
    sendMessage(text)
  }

  const toggleRecording = () => {
    setIsRecording(!isRecording)
    if (!isRecording) {
      // 模拟语音识别
      setTimeout(() => {
        setInput('查询我的信用分')
        setIsRecording(false)
      }, 2000)
    }
  }

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      {/* 顶部导航 */}
      <header className="sticky top-0 z-50 glass border-b border-slate-200/50 safe-area-top">
        <div className="flex items-center justify-between px-4 h-14">
          <button onClick={() => router.back()} className="p-2 -ml-2">
            <ChevronLeft className="h-6 w-6 text-slate-700" />
          </button>
          <div className="flex items-center gap-2">
            <div className="h-8 w-8 rounded-full bg-gradient-to-br from-indigo-500 to-purple-500 flex items-center justify-center">
              <Sparkles className="h-4 w-4 text-white" />
            </div>
            <span className="font-semibold text-slate-900">AI智能助手</span>
          </div>
          <div className="w-10" />
        </div>
      </header>

      {/* 消息列表 */}
      <div className="flex-1 overflow-y-auto px-4 py-4">
        <div className="space-y-4">
          {messages.map((message) => (
            <div
              key={message.id}
              className={cn(
                "flex gap-3",
                message.role === 'user' && "flex-row-reverse"
              )}
            >
              {/* 头像 */}
              <div className={cn(
                "flex-shrink-0 h-9 w-9 rounded-full flex items-center justify-center",
                message.role === 'assistant'
                  ? "bg-gradient-to-br from-indigo-500 to-purple-500"
                  : "bg-gradient-to-br from-slate-600 to-slate-700"
              )}>
                {message.role === 'assistant' ? (
                  <Bot className="h-5 w-5 text-white" />
                ) : (
                  <User className="h-5 w-5 text-white" />
                )}
              </div>

              {/* 消息气泡 */}
              <div className={cn(
                "max-w-[80%] rounded-2xl px-4 py-3",
                message.role === 'assistant'
                  ? "bg-white shadow-sm"
                  : "bg-gradient-to-r from-indigo-500 to-purple-500 text-white"
              )}>
                <div className={cn(
                  "text-sm whitespace-pre-wrap leading-relaxed",
                  message.role === 'assistant' ? "text-slate-700" : "text-white"
                )}>
                  {message.content}
                </div>
                
                {/* 消息操作 */}
                {message.role === 'assistant' && (
                  <div className="flex items-center gap-2 mt-3 pt-2 border-t border-slate-100">
                    <button className="p-1.5 rounded-lg hover:bg-slate-100 text-slate-400">
                      <Copy className="h-4 w-4" />
                    </button>
                    <button className="p-1.5 rounded-lg hover:bg-slate-100 text-slate-400">
                      <ThumbsUp className="h-4 w-4" />
                    </button>
                  </div>
                )}
              </div>
            </div>
          ))}

          {/* 打字指示器 */}
          {isTyping && (
            <div className="flex gap-3">
              <div className="flex-shrink-0 h-9 w-9 rounded-full bg-gradient-to-br from-indigo-500 to-purple-500 flex items-center justify-center">
                <Bot className="h-5 w-5 text-white" />
              </div>
              <div className="bg-white rounded-2xl px-4 py-3 shadow-sm">
                <div className="flex gap-1">
                  <span className="h-2 w-2 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                  <span className="h-2 w-2 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                  <span className="h-2 w-2 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
                </div>
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>
      </div>

      {/* 快捷问题 */}
      {messages.length === 1 && (
        <div className="px-4 pb-4">
          <p className="text-xs text-slate-500 mb-2">猜你想问：</p>
          <div className="flex flex-wrap gap-2">
            {presetQuestions.map((q) => {
              const Icon = q.icon
              return (
                <button
                  key={q.id}
                  onClick={() => handlePresetClick(q.text)}
                  className="flex items-center gap-1.5 px-3 py-2 rounded-full bg-white border border-slate-200 text-sm text-slate-700 hover:bg-slate-50 transition-colors"
                >
                  <Icon className="h-4 w-4 text-primary" />
                  <span>{q.text}</span>
                </button>
              )
            })}
          </div>
        </div>
      )}

      {/* 输入区域 */}
      <div className="sticky bottom-0 glass border-t border-slate-200/50 safe-area-bottom">
        <div className="px-4 py-3">
          <div className="flex items-center gap-3">
            <button
              onClick={toggleRecording}
              className={cn(
                "h-10 w-10 rounded-full flex items-center justify-center transition-all",
                isRecording
                  ? "bg-red-500 text-white animate-pulse"
                  : "bg-slate-100 text-slate-500"
              )}
            >
              {isRecording ? <MicOff className="h-5 w-5" /> : <Mic className="h-5 w-5" />}
            </button>
            <div className="flex-1 relative">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && sendMessage(input)}
                placeholder={isRecording ? "正在聆听..." : "输入您的问题..."}
                className="w-full h-10 px-4 rounded-full bg-slate-100 text-sm placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-primary/20"
                disabled={isRecording}
              />
            </div>
            <button
              onClick={() => sendMessage(input)}
              disabled={!input.trim() || isTyping}
              className={cn(
                "h-10 w-10 rounded-full flex items-center justify-center transition-all",
                input.trim()
                  ? "gradient-primary text-white shadow-button"
                  : "bg-slate-100 text-slate-300"
              )}
            >
              <Send className="h-5 w-5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
