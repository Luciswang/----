'use client'

import * as React from "react"
import { useRouter } from "next/navigation"
import { cn } from "@/lib/utils"
import {
  ChevronLeft,
  Camera,
  Image as ImageIcon,
  Mic,
  MicOff,
  MapPin,
  X,
  AlertTriangle,
  Trash2,
  Volume2,
  Lightbulb,
  Car,
  Flame,
  Bug,
  MoreHorizontal,
  CheckCircle,
  Loader2
} from "lucide-react"

// 问题类型
const problemTypes = [
  { id: 'safety', label: '安全隐患', icon: Flame, color: 'bg-red-500' },
  { id: 'environment', label: '环境卫生', icon: Trash2, color: 'bg-emerald-500' },
  { id: 'facility', label: '设施损坏', icon: Lightbulb, color: 'bg-amber-500' },
  { id: 'noise', label: '噪音扰民', icon: Volume2, color: 'bg-purple-500' },
  { id: 'parking', label: '违规停车', icon: Car, color: 'bg-blue-500' },
  { id: 'pest', label: '病虫害', icon: Bug, color: 'bg-orange-500' },
  { id: 'other', label: '其他问题', icon: MoreHorizontal, color: 'bg-slate-500' },
]

export default function ReportPage() {
  const router = useRouter()
  const [selectedType, setSelectedType] = React.useState<string | null>(null)
  const [images, setImages] = React.useState<string[]>([])
  const [description, setDescription] = React.useState('')
  const [location, setLocation] = React.useState('西湖区翠苑街道翠苑一区')
  const [isRecording, setIsRecording] = React.useState(false)
  const [isSubmitting, setIsSubmitting] = React.useState(false)
  const [showSuccess, setShowSuccess] = React.useState(false)
  const fileInputRef = React.useRef<HTMLInputElement>(null)

  const handleAddImage = () => {
    fileInputRef.current?.click()
  }

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files
    if (files && files.length > 0) {
      // 模拟添加图片
      const newImages = Array.from(files).map(() => 
        `https://picsum.photos/200/200?random=${Math.random()}`
      )
      setImages(prev => [...prev, ...newImages].slice(0, 9))
    }
  }

  const handleRemoveImage = (index: number) => {
    setImages(prev => prev.filter((_, i) => i !== index))
  }

  const toggleRecording = () => {
    setIsRecording(!isRecording)
    if (!isRecording) {
      setTimeout(() => {
        setDescription('小区门口消防通道被车辆占用，影响紧急通行')
        setIsRecording(false)
      }, 2000)
    }
  }

  const handleSubmit = () => {
    if (!selectedType || !description.trim()) return
    
    setIsSubmitting(true)
    setTimeout(() => {
      setIsSubmitting(false)
      setShowSuccess(true)
      setTimeout(() => {
        router.push('/me/reports')
      }, 2000)
    }, 1500)
  }

  if (showSuccess) {
    return (
      <div className="min-h-screen bg-slate-50 flex flex-col items-center justify-center px-8">
        <div className="h-20 w-20 rounded-full bg-emerald-100 flex items-center justify-center mb-6 animate-scale-in">
          <CheckCircle className="h-10 w-10 text-emerald-500" />
        </div>
        <h2 className="text-xl font-bold text-slate-900 mb-2">上报成功</h2>
        <p className="text-sm text-slate-500 text-center mb-4">
          感谢您的反馈，我们会尽快处理<br/>
          您将获得 <span className="text-primary font-semibold">+2积分</span> 奖励
        </p>
        <p className="text-xs text-slate-400">正在跳转...</p>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-slate-50">
      {/* 顶部导航 */}
      <header className="sticky top-0 z-50 glass border-b border-slate-200/50 safe-area-top">
        <div className="flex items-center justify-between px-4 h-14">
          <button onClick={() => router.back()} className="p-2 -ml-2">
            <ChevronLeft className="h-6 w-6 text-slate-700" />
          </button>
          <span className="font-semibold text-slate-900">问题上报</span>
          <div className="w-10" />
        </div>
      </header>

      <div className="px-4 py-6 space-y-6">
        {/* 问题类型选择 */}
        <div>
          <h3 className="text-sm font-semibold text-slate-700 mb-3">问题类型</h3>
          <div className="grid grid-cols-4 gap-3">
            {problemTypes.map((type) => {
              const Icon = type.icon
              const isSelected = selectedType === type.id
              return (
                <button
                  key={type.id}
                  onClick={() => setSelectedType(type.id)}
                  className={cn(
                    "flex flex-col items-center gap-2 p-3 rounded-xl border-2 transition-all",
                    isSelected
                      ? "border-primary bg-primary/5"
                      : "border-slate-200 bg-white"
                  )}
                >
                  <div className={cn("h-10 w-10 rounded-xl flex items-center justify-center", type.color)}>
                    <Icon className="h-5 w-5 text-white" />
                  </div>
                  <span className={cn(
                    "text-xs font-medium",
                    isSelected ? "text-primary" : "text-slate-600"
                  )}>
                    {type.label}
                  </span>
                </button>
              )
            })}
          </div>
        </div>

        {/* 照片上传 */}
        <div>
          <h3 className="text-sm font-semibold text-slate-700 mb-3">
            现场照片 <span className="font-normal text-slate-400">（最多9张）</span>
          </h3>
          <div className="grid grid-cols-3 gap-3">
            {images.map((img, index) => (
              <div key={index} className="relative aspect-square rounded-xl overflow-hidden bg-slate-200">
                <img src={img} alt="" className="w-full h-full object-cover" />
                <button
                  onClick={() => handleRemoveImage(index)}
                  className="absolute top-1 right-1 h-6 w-6 rounded-full bg-black/50 flex items-center justify-center"
                >
                  <X className="h-4 w-4 text-white" />
                </button>
              </div>
            ))}
            {images.length < 9 && (
              <>
                <button
                  onClick={handleAddImage}
                  className="aspect-square rounded-xl border-2 border-dashed border-slate-300 flex flex-col items-center justify-center gap-1 text-slate-400 hover:bg-slate-50 transition-colors"
                >
                  <Camera className="h-6 w-6" />
                  <span className="text-xs">拍照</span>
                </button>
                <button
                  onClick={handleAddImage}
                  className="aspect-square rounded-xl border-2 border-dashed border-slate-300 flex flex-col items-center justify-center gap-1 text-slate-400 hover:bg-slate-50 transition-colors"
                >
                  <ImageIcon className="h-6 w-6" />
                  <span className="text-xs">相册</span>
                </button>
              </>
            )}
          </div>
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            multiple
            className="hidden"
            onChange={handleFileChange}
          />
        </div>

        {/* 问题描述 */}
        <div>
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-sm font-semibold text-slate-700">问题描述</h3>
            <button
              onClick={toggleRecording}
              className={cn(
                "flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium transition-all",
                isRecording
                  ? "bg-red-500 text-white animate-pulse"
                  : "bg-slate-100 text-slate-600"
              )}
            >
              {isRecording ? <MicOff className="h-3.5 w-3.5" /> : <Mic className="h-3.5 w-3.5" />}
              {isRecording ? '停止录音' : '语音输入'}
            </button>
          </div>
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="请详细描述问题情况..."
            className="w-full h-28 p-4 rounded-xl bg-white border border-slate-200 text-sm placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-primary/20 resize-none"
          />
          <p className="text-xs text-slate-400 mt-1 text-right">{description.length}/200</p>
        </div>

        {/* 位置信息 */}
        <div>
          <h3 className="text-sm font-semibold text-slate-700 mb-3">位置信息</h3>
          <button className="w-full p-4 rounded-xl bg-white border border-slate-200 flex items-center gap-3">
            <div className="h-10 w-10 rounded-xl bg-primary/10 flex items-center justify-center">
              <MapPin className="h-5 w-5 text-primary" />
            </div>
            <div className="flex-1 text-left">
              <p className="text-sm text-slate-700">{location}</p>
              <p className="text-xs text-slate-400 mt-0.5">点击修改位置</p>
            </div>
          </button>
        </div>

        {/* 提示信息 */}
        <div className="p-4 rounded-xl bg-amber-50 border border-amber-200 flex gap-3">
          <AlertTriangle className="h-5 w-5 text-amber-500 flex-shrink-0 mt-0.5" />
          <div className="text-sm text-amber-800">
            <p className="font-medium mb-1">温馨提示</p>
            <p className="text-xs text-amber-600">
              请确保上报内容真实有效，恶意虚假上报将影响您的信用分
            </p>
          </div>
        </div>
      </div>

      {/* 底部提交按钮 */}
      <div className="fixed bottom-0 left-0 right-0 p-4 glass border-t border-slate-200/50 safe-area-bottom max-w-md mx-auto">
        <button
          onClick={handleSubmit}
          disabled={!selectedType || !description.trim() || isSubmitting}
          className={cn(
            "w-full h-12 rounded-xl font-semibold text-white transition-all flex items-center justify-center gap-2",
            selectedType && description.trim()
              ? "gradient-primary shadow-button"
              : "bg-slate-300"
          )}
        >
          {isSubmitting ? (
            <>
              <Loader2 className="h-5 w-5 animate-spin" />
              提交中...
            </>
          ) : (
            '提交上报'
          )}
        </button>
      </div>
    </div>
  )
}
