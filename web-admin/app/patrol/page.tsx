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
  Eye,
  Play,
  CheckCircle,
  Clock,
  MapPin,
  User,
  Calendar,
  Route,
  Camera,
  FileText,
  TrendingUp,
  AlertTriangle,
  ChevronRight,
  Image,
  Navigation
} from 'lucide-react'

// 巡查任务数据
const patrolTasks = [
  { 
    id: 'PT2026011501', 
    title: '幸福街道A区日常巡查',
    type: '日常巡查',
    grid: 'A区-01',
    worker: '王明华',
    route: ['建设路15号', '和平路5号', '幸福广场', '社区服务中心'],
    status: 'completed',
    startTime: '2026-01-15 08:00',
    endTime: '2026-01-15 10:30',
    checkpoints: 12,
    completedCheckpoints: 12,
    issues: 2,
    photos: 8
  },
  { 
    id: 'PT2026011502', 
    title: '消防安全专项检查',
    type: '专项巡查',
    grid: 'B区-01',
    worker: '张建国',
    route: ['中山大道28号', '消防通道', '消防设施点'],
    status: 'in_progress',
    startTime: '2026-01-15 09:00',
    endTime: null,
    checkpoints: 8,
    completedCheckpoints: 5,
    issues: 1,
    photos: 3
  },
  { 
    id: 'PT2026011503', 
    title: '环境卫生巡查',
    type: '日常巡查',
    grid: 'C区-01',
    worker: '刘德华',
    route: ['主干道', '垃圾分类点', '绿化带'],
    status: 'pending',
    startTime: '2026-01-15 14:00',
    endTime: null,
    checkpoints: 10,
    completedCheckpoints: 0,
    issues: 0,
    photos: 0
  },
  { 
    id: 'PT2026011504', 
    title: '独居老人关怀巡访',
    type: '关怀巡访',
    grid: 'A区-02',
    worker: '李晓红',
    route: ['建设路8号', '和平路12号', '中山路3号'],
    status: 'completed',
    startTime: '2026-01-15 07:30',
    endTime: '2026-01-15 09:00',
    checkpoints: 6,
    completedCheckpoints: 6,
    issues: 0,
    photos: 4
  },
]

// 巡查记录
const patrolRecords = [
  {
    id: 1,
    taskId: 'PT2026011501',
    checkpoint: '建设路15号',
    time: '08:15',
    status: 'normal',
    note: '无异常',
    photo: true
  },
  {
    id: 2,
    taskId: 'PT2026011501',
    checkpoint: '和平路5号',
    time: '08:45',
    status: 'issue',
    note: '发现垃圾桶满溢，已上报',
    photo: true
  },
  {
    id: 3,
    taskId: 'PT2026011501',
    checkpoint: '幸福广场',
    time: '09:20',
    status: 'normal',
    note: '广场秩序良好',
    photo: true
  },
  {
    id: 4,
    taskId: 'PT2026011502',
    checkpoint: '中山大道28号',
    time: '09:15',
    status: 'issue',
    note: '消防通道被占用，已通知车主移车',
    photo: true
  },
]

// 统计数据
const statsData = [
  { title: '今日任务', value: 12, icon: <Route className="h-5 w-5" />, color: 'primary' },
  { title: '进行中', value: 3, icon: <Play className="h-5 w-5" />, color: 'info' },
  { title: '已完成', value: 8, icon: <CheckCircle className="h-5 w-5" />, color: 'success' },
  { title: '发现问题', value: 5, icon: <AlertTriangle className="h-5 w-5" />, color: 'warning' },
]

export default function PatrolPage() {
  const [activeNav, setActiveNav] = React.useState('patrol')
  const [activeTab, setActiveTab] = React.useState<'tasks' | 'records'>('tasks')
  const [selectedTask, setSelectedTask] = React.useState<typeof patrolTasks[0] | null>(null)
  const { addToast } = useToast()

  const handleCreateTask = () => {
    addToast({ type: 'info', title: '创建任务', message: '正在打开任务创建表单...' })
  }

  const handleStartPatrol = (task: typeof patrolTasks[0]) => {
    addToast({ type: 'success', title: '开始巡查', message: `巡查任务 ${task.id} 已开始` })
  }

  const handleViewTask = (task: typeof patrolTasks[0]) => {
    setSelectedTask(task)
  }

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'pending':
        return (
          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-muted text-muted-foreground text-xs font-medium">
            <Clock className="h-3 w-3" />
            待执行
          </span>
        )
      case 'in_progress':
        return (
          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-primary/10 text-primary text-xs font-medium">
            <Play className="h-3 w-3" />
            进行中
          </span>
        )
      case 'completed':
        return (
          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-success/10 text-success text-xs font-medium">
            <CheckCircle className="h-3 w-3" />
            已完成
          </span>
        )
      default:
        return null
    }
  }

  const getRecordStatusIcon = (status: string) => {
    if (status === 'normal') {
      return <CheckCircle className="h-4 w-4 text-success" />
    }
    return <AlertTriangle className="h-4 w-4 text-warning" />
  }

  return (
    <div className="flex min-h-screen bg-background">
      <Sidebar />
      
      <main className="flex-1 ml-64 p-8">
        {/* 页面标题 */}
        <header className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-2xl font-bold text-foreground">巡查管理</h1>
            <p className="text-sm text-muted-foreground mt-1">管理社区巡查任务与记录</p>
          </div>
          <Button onClick={handleCreateTask}>
            <Plus className="h-4 w-4 mr-2" />
            创建巡查任务
          </Button>
        </header>

        {/* 统计卡片 */}
        <div className="grid grid-cols-4 gap-5 mb-8">
          {statsData.map((stat, index) => (
            <Card key={index} className="border-t-[3px]" style={{ borderTopColor: `hsl(var(--${stat.color}))` }}>
              <CardContent className="pt-5">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-sm text-muted-foreground">{stat.title}</span>
                  <div className={`h-10 w-10 rounded-lg bg-${stat.color}/10 flex items-center justify-center text-${stat.color}`}>
                    {stat.icon}
                  </div>
                </div>
                <span className="text-3xl font-bold text-foreground">{stat.value}</span>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* 标签切换 */}
        <div className="flex items-center gap-4 mb-6">
          <div className="flex gap-1 p-1 bg-muted rounded-lg">
            <Button
              variant={activeTab === 'tasks' ? 'secondary' : 'ghost'}
              size="sm"
              onClick={() => setActiveTab('tasks')}
              className="gap-2"
            >
              <Route className="h-4 w-4" />
              巡查任务
            </Button>
            <Button
              variant={activeTab === 'records' ? 'secondary' : 'ghost'}
              size="sm"
              onClick={() => setActiveTab('records')}
              className="gap-2"
            >
              <FileText className="h-4 w-4" />
              巡查记录
            </Button>
          </div>
        </div>

        {activeTab === 'tasks' ? (
          <div className="grid grid-cols-3 gap-6">
            {/* 任务列表 */}
            <div className="col-span-2 space-y-4">
              {patrolTasks.map((task) => (
                <Card 
                  key={task.id}
                  className={`cursor-pointer hover:shadow-md transition-all ${
                    selectedTask?.id === task.id ? 'ring-2 ring-primary' : ''
                  }`}
                  onClick={() => handleViewTask(task)}
                >
                  <CardContent className="p-4">
                    <div className="flex items-start justify-between mb-3">
                      <div>
                        <div className="flex items-center gap-2 mb-1">
                          <span className="text-xs text-muted-foreground font-mono">{task.id}</span>
                          {getStatusBadge(task.status)}
                          <span className="px-2 py-0.5 rounded bg-muted text-muted-foreground text-xs">
                            {task.type}
                          </span>
                        </div>
                        <h3 className="font-medium text-foreground">{task.title}</h3>
                      </div>
                      {task.status === 'pending' && (
                        <Button 
                          size="sm"
                          onClick={(e) => {
                            e.stopPropagation()
                            handleStartPatrol(task)
                          }}
                        >
                          <Play className="h-4 w-4 mr-1" />
                          开始
                        </Button>
                      )}
                    </div>

                    {/* 进度条 */}
                    <div className="mb-3">
                      <div className="flex items-center justify-between text-xs text-muted-foreground mb-1">
                        <span>巡查进度</span>
                        <span>{task.completedCheckpoints}/{task.checkpoints} 打卡点</span>
                      </div>
                      <div className="w-full h-2 bg-muted rounded-full overflow-hidden">
                        <div 
                          className="h-full bg-primary rounded-full transition-all"
                          style={{ width: `${(task.completedCheckpoints / task.checkpoints) * 100}%` }}
                        />
                      </div>
                    </div>

                    {/* 详细信息 */}
                    <div className="flex items-center gap-4 text-xs text-muted-foreground">
                      <span className="flex items-center gap-1">
                        <MapPin className="h-3 w-3" />
                        {task.grid}
                      </span>
                      <span className="flex items-center gap-1">
                        <User className="h-3 w-3" />
                        {task.worker}
                      </span>
                      <span className="flex items-center gap-1">
                        <Clock className="h-3 w-3" />
                        {task.startTime}
                      </span>
                      {task.issues > 0 && (
                        <span className="flex items-center gap-1 text-warning">
                          <AlertTriangle className="h-3 w-3" />
                          {task.issues}个问题
                        </span>
                      )}
                      {task.photos > 0 && (
                        <span className="flex items-center gap-1">
                          <Camera className="h-3 w-3" />
                          {task.photos}张照片
                        </span>
                      )}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* 任务详情 */}
            <Card className="h-fit sticky top-8">
              <CardHeader className="pb-4">
                <CardTitle className="text-base">任务详情</CardTitle>
              </CardHeader>
              <CardContent>
                {selectedTask ? (
                  <div className="space-y-4">
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <span className="text-xs text-muted-foreground font-mono">{selectedTask.id}</span>
                        {getStatusBadge(selectedTask.status)}
                      </div>
                      <h3 className="font-medium text-foreground">{selectedTask.title}</h3>
                    </div>

                    {/* 巡查路线 */}
                    <div className="pt-4 border-t">
                      <h4 className="text-sm font-medium mb-3 flex items-center gap-2">
                        <Navigation className="h-4 w-4" />
                        巡查路线
                      </h4>
                      <div className="space-y-2">
                        {selectedTask.route.map((point, index) => (
                          <div key={index} className="flex items-center gap-3">
                            <div className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-medium ${
                              index < selectedTask.completedCheckpoints 
                                ? 'bg-success text-white' 
                                : 'bg-muted text-muted-foreground'
                            }`}>
                              {index + 1}
                            </div>
                            <span className="text-sm">{point}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* 统计 */}
                    <div className="grid grid-cols-2 gap-3 pt-4 border-t">
                      <div className="text-center p-3 rounded-lg bg-muted/50">
                        <div className="text-2xl font-bold text-foreground">{selectedTask.checkpoints}</div>
                        <div className="text-xs text-muted-foreground">打卡点</div>
                      </div>
                      <div className="text-center p-3 rounded-lg bg-muted/50">
                        <div className="text-2xl font-bold text-foreground">{selectedTask.photos}</div>
                        <div className="text-xs text-muted-foreground">拍照记录</div>
                      </div>
                    </div>

                    {/* 操作按钮 */}
                    <div className="flex gap-2 pt-4 border-t">
                      <Button className="flex-1" variant="outline">
                        <Eye className="h-4 w-4 mr-2" />
                        查看详情
                      </Button>
                    </div>
                  </div>
                ) : (
                  <div className="text-center py-12 text-muted-foreground">
                    <Route className="h-12 w-12 mx-auto mb-4 opacity-30" />
                    <p className="text-sm">选择任务查看详情</p>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        ) : (
          /* 巡查记录表格 */
          <Card>
            <CardContent className="p-0">
              <div className="rounded-lg border overflow-hidden">
                <table className="w-full">
                  <thead className="bg-muted/50">
                    <tr>
                      <th className="px-4 py-3 text-left text-xs font-medium text-muted-foreground">时间</th>
                      <th className="px-4 py-3 text-left text-xs font-medium text-muted-foreground">任务编号</th>
                      <th className="px-4 py-3 text-left text-xs font-medium text-muted-foreground">打卡点</th>
                      <th className="px-4 py-3 text-left text-xs font-medium text-muted-foreground">状态</th>
                      <th className="px-4 py-3 text-left text-xs font-medium text-muted-foreground">备注</th>
                      <th className="px-4 py-3 text-left text-xs font-medium text-muted-foreground">照片</th>
                      <th className="px-4 py-3 text-left text-xs font-medium text-muted-foreground">操作</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y">
                    {patrolRecords.map((record) => (
                      <tr key={record.id} className="hover:bg-muted/30 transition-colors">
                        <td className="px-4 py-3 text-sm text-foreground">{record.time}</td>
                        <td className="px-4 py-3">
                          <span className="text-xs text-muted-foreground font-mono">{record.taskId}</span>
                        </td>
                        <td className="px-4 py-3">
                          <div className="flex items-center gap-2 text-sm">
                            <MapPin className="h-4 w-4 text-primary" />
                            {record.checkpoint}
                          </div>
                        </td>
                        <td className="px-4 py-3">
                          <div className="flex items-center gap-2">
                            {getRecordStatusIcon(record.status)}
                            <span className={`text-sm ${record.status === 'normal' ? 'text-success' : 'text-warning'}`}>
                              {record.status === 'normal' ? '正常' : '发现问题'}
                            </span>
                          </div>
                        </td>
                        <td className="px-4 py-3 text-sm text-muted-foreground max-w-[200px] truncate">
                          {record.note}
                        </td>
                        <td className="px-4 py-3">
                          {record.photo && (
                            <Button variant="ghost" size="sm" className="h-8 gap-1">
                              <Image className="h-4 w-4" />
                              查看
                            </Button>
                          )}
                        </td>
                        <td className="px-4 py-3">
                          <Button variant="ghost" size="sm" className="h-8">
                            <Eye className="h-4 w-4" />
                          </Button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        )}
      </main>
    </div>
  )
}
