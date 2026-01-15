'use client'

import * as React from 'react'
import { Sidebar } from '@/components/sidebar'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { useToast } from '@/components/ui/toast'
import { 
  Plus,
  Search,
  Filter,
  MoreHorizontal,
  Eye,
  Edit3,
  Clock,
  CheckCircle,
  AlertTriangle,
  XCircle,
  MapPin,
  User,
  Calendar,
  FileText,
  Send,
  Mic,
  Camera,
  RefreshCw,
  ChevronRight,
  ArrowUpRight,
  Paperclip
} from 'lucide-react'

// 工单数据
const workOrders = [
  { 
    id: '#WO2026011501', 
    title: '建设路15号消防通道被占用', 
    category: '安全隐患',
    priority: '高',
    status: 'pending',
    location: '幸福街道建设路15号',
    reporter: '系统巡检',
    assignee: '王明华',
    grid: 'A区-01',
    createTime: '2026-01-15 09:30',
    deadline: '2026-01-15 17:00',
    description: '建设路15号小区消防通道被多辆私家车占用，存在安全隐患。'
  },
  { 
    id: '#WO2026011502', 
    title: '社区垃圾分类宣传活动准备', 
    category: '社区活动',
    priority: '中',
    status: 'processing',
    location: '幸福街道社区服务中心',
    reporter: '李晓红',
    assignee: '张建国',
    grid: 'B区-01',
    createTime: '2026-01-15 08:15',
    deadline: '2026-01-20 18:00',
    description: '组织社区垃圾分类宣传活动，需要准备宣传资料和场地布置。'
  },
  { 
    id: '#WO2026011503', 
    title: '路灯损坏报修', 
    category: '设施维修',
    priority: '中',
    status: 'completed',
    location: '幸福街道中山大道28号',
    reporter: '居民举报',
    assignee: '维修组',
    grid: 'C区-01',
    createTime: '2026-01-14 16:45',
    deadline: '2026-01-15 12:00',
    completedTime: '2026-01-15 10:30',
    description: '中山大道28号路段路灯损坏，夜间照明不足。'
  },
  { 
    id: '#WO2026011504', 
    title: '噪音扰民投诉', 
    category: '居民投诉',
    priority: '高',
    status: 'pending',
    location: '幸福街道和平路5号',
    reporter: '居民举报',
    assignee: null,
    grid: 'A区-02',
    createTime: '2026-01-15 11:20',
    deadline: '2026-01-15 18:00',
    description: '和平路5号二楼装修施工产生噪音，影响周边居民休息。'
  },
  { 
    id: '#WO2026011505', 
    title: '老人独居关怀巡访', 
    category: '民生服务',
    priority: '低',
    status: 'processing',
    location: '幸福街道建设路8号',
    reporter: '社区网格',
    assignee: '李晓红',
    grid: 'A区-02',
    createTime: '2026-01-15 07:00',
    deadline: '2026-01-15 12:00',
    description: '对辖区独居老人进行日常关怀巡访，了解生活需求。'
  },
]

// 统计数据
const statsData = [
  { title: '今日工单', value: 24, change: 5, icon: <FileText className="h-5 w-5" />, color: 'primary' },
  { title: '待处理', value: 8, change: -2, icon: <Clock className="h-5 w-5" />, color: 'warning' },
  { title: '处理中', value: 10, change: 3, icon: <RefreshCw className="h-5 w-5" />, color: 'info' },
  { title: '已完成', value: 6, change: 4, icon: <CheckCircle className="h-5 w-5" />, color: 'success' },
]

// 工单类别
const categories = ['全部', '安全隐患', '设施维修', '居民投诉', '民生服务', '社区活动', '其他']

export default function WorkOrdersPage() {
  const [activeNav, setActiveNav] = React.useState('work-orders')
  const [activeCategory, setActiveCategory] = React.useState('全部')
  const [activeStatus, setActiveStatus] = React.useState<string | null>(null)
  const [searchTerm, setSearchTerm] = React.useState('')
  const [selectedOrder, setSelectedOrder] = React.useState<typeof workOrders[0] | null>(null)
  const { addToast } = useToast()

  const handleCreateOrder = () => {
    addToast({ type: 'info', title: '新建工单', message: '正在打开工单创建表单...' })
  }

  const handleViewOrder = (order: typeof workOrders[0]) => {
    setSelectedOrder(order)
    addToast({ type: 'info', title: '查看工单', message: `正在查看工单 ${order.id}` })
  }

  const handleAssignOrder = (order: typeof workOrders[0]) => {
    addToast({ type: 'success', title: '派发工单', message: `工单 ${order.id} 已派发` })
  }

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'pending':
        return (
          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-warning/10 text-warning text-xs font-medium">
            <Clock className="h-3 w-3" />
            待处理
          </span>
        )
      case 'processing':
        return (
          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-primary/10 text-primary text-xs font-medium">
            <RefreshCw className="h-3 w-3" />
            处理中
          </span>
        )
      case 'completed':
        return (
          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-success/10 text-success text-xs font-medium">
            <CheckCircle className="h-3 w-3" />
            已完成
          </span>
        )
      case 'cancelled':
        return (
          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-muted text-muted-foreground text-xs font-medium">
            <XCircle className="h-3 w-3" />
            已取消
          </span>
        )
      default:
        return null
    }
  }

  const getPriorityBadge = (priority: string) => {
    switch (priority) {
      case '高':
        return <span className="px-2 py-0.5 rounded bg-destructive/10 text-destructive text-xs font-medium">紧急</span>
      case '中':
        return <span className="px-2 py-0.5 rounded bg-warning/10 text-warning text-xs font-medium">普通</span>
      case '低':
        return <span className="px-2 py-0.5 rounded bg-muted text-muted-foreground text-xs font-medium">低优</span>
      default:
        return null
    }
  }

  const filteredOrders = workOrders.filter(order => {
    const matchCategory = activeCategory === '全部' || order.category === activeCategory
    const matchStatus = !activeStatus || order.status === activeStatus
    const matchSearch = order.title.includes(searchTerm) || order.id.includes(searchTerm)
    return matchCategory && matchStatus && matchSearch
  })

  return (
    <div className="flex min-h-screen bg-background">
      <Sidebar />
      
      <main className="flex-1 ml-64 p-8">
        {/* 页面标题 */}
        <header className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-2xl font-bold text-foreground">工单管理</h1>
            <p className="text-sm text-muted-foreground mt-1">管理和跟踪社区事件工单</p>
          </div>
          <div className="flex items-center gap-3">
            <Button variant="outline" size="sm">
              <Mic className="h-4 w-4 mr-2" />
              语音录入
            </Button>
            <Button variant="outline" size="sm">
              <Camera className="h-4 w-4 mr-2" />
              拍照上报
            </Button>
            <Button onClick={handleCreateOrder}>
              <Plus className="h-4 w-4 mr-2" />
              新建工单
            </Button>
          </div>
        </header>

        {/* 统计卡片 */}
        <div className="grid grid-cols-4 gap-5 mb-8">
          {statsData.map((stat, index) => (
            <Card 
              key={index} 
              className={`border-t-[3px] cursor-pointer hover:shadow-md transition-all ${
                activeStatus === (index === 1 ? 'pending' : index === 2 ? 'processing' : index === 3 ? 'completed' : null)
                  ? 'ring-2 ring-primary'
                  : ''
              }`}
              style={{ borderTopColor: `hsl(var(--${stat.color}))` }}
              onClick={() => {
                const statusMap = [null, 'pending', 'processing', 'completed']
                setActiveStatus(activeStatus === statusMap[index] ? null : statusMap[index])
              }}
            >
              <CardContent className="pt-5">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-sm text-muted-foreground">{stat.title}</span>
                  <div className={`h-10 w-10 rounded-lg bg-${stat.color}/10 flex items-center justify-center text-${stat.color}`}>
                    {stat.icon}
                  </div>
                </div>
                <div className="flex items-end gap-2">
                  <span className="text-3xl font-bold text-foreground">{stat.value}</span>
                  <span className={`text-sm mb-1 ${stat.change > 0 ? 'text-success' : 'text-destructive'}`}>
                    {stat.change > 0 ? '+' : ''}{stat.change}
                  </span>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="grid grid-cols-3 gap-6">
          {/* 工单列表 */}
          <div className="col-span-2 space-y-4">
            {/* 筛选栏 */}
            <div className="flex items-center gap-4">
              <div className="flex gap-1 flex-wrap">
                {categories.map((cat) => (
                  <Button
                    key={cat}
                    variant={activeCategory === cat ? 'secondary' : 'ghost'}
                    size="sm"
                    onClick={() => setActiveCategory(cat)}
                    className="text-xs"
                  >
                    {cat}
                  </Button>
                ))}
              </div>
              <div className="flex-1" />
              <div className="relative w-48">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <input
                  type="text"
                  placeholder="搜索工单..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-9 pr-4 py-2 rounded-lg border bg-background text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </div>
            </div>

            {/* 工单卡片列表 */}
            <div className="space-y-3">
              {filteredOrders.map((order) => (
                <Card 
                  key={order.id}
                  className={`cursor-pointer hover:shadow-md transition-all ${
                    selectedOrder?.id === order.id ? 'ring-2 ring-primary' : ''
                  }`}
                  onClick={() => handleViewOrder(order)}
                >
                  <CardContent className="p-4">
                    <div className="flex items-start gap-4">
                      {/* 优先级指示条 */}
                      <div className={`w-1 h-full min-h-[80px] rounded-full ${
                        order.priority === '高' ? 'bg-destructive' : 
                        order.priority === '中' ? 'bg-warning' : 'bg-muted'
                      }`} />
                      
                      <div className="flex-1 min-w-0">
                        {/* 标题行 */}
                        <div className="flex items-center gap-2 mb-2">
                          <span className="text-xs text-muted-foreground font-mono">{order.id}</span>
                          {getStatusBadge(order.status)}
                          {getPriorityBadge(order.priority)}
                          <span className="px-2 py-0.5 rounded bg-muted text-muted-foreground text-xs">
                            {order.category}
                          </span>
                        </div>
                        
                        {/* 标题 */}
                        <h3 className="text-sm font-medium text-foreground mb-2">{order.title}</h3>
                        
                        {/* 详细信息 */}
                        <div className="flex items-center gap-4 text-xs text-muted-foreground">
                          <span className="flex items-center gap-1">
                            <MapPin className="h-3 w-3" />
                            {order.location}
                          </span>
                          <span className="flex items-center gap-1">
                            <User className="h-3 w-3" />
                            {order.assignee || '待派发'}
                          </span>
                          <span className="flex items-center gap-1">
                            <Calendar className="h-3 w-3" />
                            {order.createTime}
                          </span>
                        </div>
                      </div>

                      {/* 操作按钮 */}
                      <div className="flex items-center gap-1">
                        {order.status === 'pending' && !order.assignee && (
                          <Button 
                            size="sm" 
                            onClick={(e) => {
                              e.stopPropagation()
                              handleAssignOrder(order)
                            }}
                          >
                            <Send className="h-4 w-4 mr-1" />
                            派发
                          </Button>
                        )}
                        <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                          <ChevronRight className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* 工单详情面板 */}
          <Card className="h-fit sticky top-8">
            <CardHeader className="pb-4">
              <CardTitle className="text-base">工单详情</CardTitle>
            </CardHeader>
            <CardContent>
              {selectedOrder ? (
                <div className="space-y-4">
                  {/* 基本信息 */}
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-xs text-muted-foreground font-mono">{selectedOrder.id}</span>
                      {getStatusBadge(selectedOrder.status)}
                    </div>
                    <h3 className="font-medium text-foreground">{selectedOrder.title}</h3>
                    <p className="text-sm text-muted-foreground">{selectedOrder.description}</p>
                  </div>

                  {/* 详细字段 */}
                  <div className="space-y-3 pt-4 border-t">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-muted-foreground">类别</span>
                      <span className="font-medium">{selectedOrder.category}</span>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-muted-foreground">优先级</span>
                      {getPriorityBadge(selectedOrder.priority)}
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-muted-foreground">位置</span>
                      <span className="font-medium text-right max-w-[180px]">{selectedOrder.location}</span>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-muted-foreground">网格</span>
                      <span className="font-medium">{selectedOrder.grid}</span>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-muted-foreground">上报人</span>
                      <span className="font-medium">{selectedOrder.reporter}</span>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-muted-foreground">负责人</span>
                      <span className="font-medium">{selectedOrder.assignee || '-'}</span>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-muted-foreground">创建时间</span>
                      <span className="font-medium">{selectedOrder.createTime}</span>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-muted-foreground">截止时间</span>
                      <span className="font-medium text-warning">{selectedOrder.deadline}</span>
                    </div>
                  </div>

                  {/* 操作按钮 */}
                  <div className="flex gap-2 pt-4 border-t">
                    {selectedOrder.status === 'pending' && (
                      <Button className="flex-1" onClick={() => handleAssignOrder(selectedOrder)}>
                        <Send className="h-4 w-4 mr-2" />
                        派发工单
                      </Button>
                    )}
                    {selectedOrder.status === 'processing' && (
                      <Button className="flex-1" variant="success">
                        <CheckCircle className="h-4 w-4 mr-2" />
                        完成处理
                      </Button>
                    )}
                    <Button variant="outline" className="flex-1">
                      <Edit3 className="h-4 w-4 mr-2" />
                      编辑
                    </Button>
                  </div>
                </div>
              ) : (
                <div className="text-center py-12 text-muted-foreground">
                  <FileText className="h-12 w-12 mx-auto mb-4 opacity-30" />
                  <p className="text-sm">选择工单查看详情</p>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  )
}
