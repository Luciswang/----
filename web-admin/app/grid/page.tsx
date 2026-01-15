'use client'

import * as React from 'react'
import { Sidebar } from '@/components/sidebar'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { useToast } from '@/components/ui/toast'
import { 
  MapPin, 
  Users, 
  Phone, 
  Mail,
  Plus,
  Search,
  Filter,
  MoreHorizontal,
  Eye,
  Edit3,
  UserCheck,
  UserX,
  Clock,
  CheckCircle,
  AlertTriangle,
  TrendingUp,
  Map,
  Grid3X3
} from 'lucide-react'

// 网格员数据
const gridWorkers = [
  { 
    id: 1, 
    name: '王明华', 
    avatar: '王', 
    phone: '138****5678', 
    email: 'wang***@gov.cn',
    grid: '幸福街道A区-01',
    status: 'online',
    taskCount: 12,
    completedToday: 8,
    rating: 4.8,
    joinDate: '2024-03-15'
  },
  { 
    id: 2, 
    name: '李晓红', 
    avatar: '李', 
    phone: '139****1234', 
    email: 'li***@gov.cn',
    grid: '幸福街道A区-02',
    status: 'online',
    taskCount: 15,
    completedToday: 12,
    rating: 4.9,
    joinDate: '2023-08-20'
  },
  { 
    id: 3, 
    name: '张建国', 
    avatar: '张', 
    phone: '137****9876', 
    email: 'zhang***@gov.cn',
    grid: '幸福街道B区-01',
    status: 'busy',
    taskCount: 8,
    completedToday: 5,
    rating: 4.7,
    joinDate: '2024-01-10'
  },
  { 
    id: 4, 
    name: '陈秀英', 
    avatar: '陈', 
    phone: '136****5432', 
    email: 'chen***@gov.cn',
    grid: '幸福街道B区-02',
    status: 'offline',
    taskCount: 10,
    completedToday: 0,
    rating: 4.6,
    joinDate: '2023-11-05'
  },
  { 
    id: 5, 
    name: '刘德华', 
    avatar: '刘', 
    phone: '135****8765', 
    email: 'liu***@gov.cn',
    grid: '幸福街道C区-01',
    status: 'online',
    taskCount: 18,
    completedToday: 14,
    rating: 4.9,
    joinDate: '2023-06-18'
  },
]

// 网格区域数据
const gridAreas = [
  { id: 1, name: 'A区-01', workers: 2, residents: 1256, issues: 3, color: 'bg-success/20 border-success' },
  { id: 2, name: 'A区-02', workers: 1, residents: 982, issues: 1, color: 'bg-success/20 border-success' },
  { id: 3, name: 'B区-01', workers: 2, residents: 1450, issues: 5, color: 'bg-warning/20 border-warning' },
  { id: 4, name: 'B区-02', workers: 1, residents: 876, issues: 2, color: 'bg-success/20 border-success' },
  { id: 5, name: 'C区-01', workers: 2, residents: 1680, issues: 8, color: 'bg-destructive/20 border-destructive' },
  { id: 6, name: 'C区-02', workers: 1, residents: 1120, issues: 4, color: 'bg-warning/20 border-warning' },
]

// 统计数据
const statsData = [
  { title: '网格员总数', value: 32, change: 2, icon: <Users className="h-5 w-5" /> },
  { title: '在线网格员', value: 28, change: 5, icon: <UserCheck className="h-5 w-5" /> },
  { title: '今日工单', value: 156, change: 12, icon: <Clock className="h-5 w-5" /> },
  { title: '完成率', value: '89%', change: 3, icon: <CheckCircle className="h-5 w-5" /> },
]

export default function GridManagementPage() {
  const [activeNav, setActiveNav] = React.useState('grid-management')
  const [activeTab, setActiveTab] = React.useState<'workers' | 'areas'>('workers')
  const [searchTerm, setSearchTerm] = React.useState('')
  const { addToast } = useToast()

  const handleViewWorker = (name: string) => {
    addToast({ type: 'info', title: '查看详情', message: `正在查看 ${name} 的详细信息...` })
  }

  const handleEditWorker = (name: string) => {
    addToast({ type: 'info', title: '编辑信息', message: `正在编辑 ${name} 的信息...` })
  }

  const handleAddWorker = () => {
    addToast({ type: 'info', title: '添加网格员', message: '正在打开添加网格员表单...' })
  }

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'online':
        return (
          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-success/10 text-success text-xs font-medium">
            <span className="w-1.5 h-1.5 rounded-full bg-success animate-pulse" />
            在线
          </span>
        )
      case 'busy':
        return (
          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-warning/10 text-warning text-xs font-medium">
            <span className="w-1.5 h-1.5 rounded-full bg-warning" />
            忙碌
          </span>
        )
      case 'offline':
        return (
          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-muted text-muted-foreground text-xs font-medium">
            <span className="w-1.5 h-1.5 rounded-full bg-muted-foreground" />
            离线
          </span>
        )
      default:
        return null
    }
  }

  const filteredWorkers = gridWorkers.filter(worker =>
    worker.name.includes(searchTerm) || worker.grid.includes(searchTerm)
  )

  return (
    <div className="flex min-h-screen bg-background">
      <Sidebar />
      
      <main className="flex-1 ml-64 p-8">
        {/* 页面标题 */}
        <header className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-2xl font-bold text-foreground">网格管理</h1>
            <p className="text-sm text-muted-foreground mt-1">管理社区网格划分与网格员信息</p>
          </div>
          <Button onClick={handleAddWorker}>
            <Plus className="h-4 w-4 mr-2" />
            添加网格员
          </Button>
        </header>

        {/* 统计卡片 */}
        <div className="grid grid-cols-4 gap-5 mb-8">
          {statsData.map((stat, index) => (
            <Card key={index} className="border-t-[3px] border-t-primary">
              <CardContent className="pt-5">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-sm text-muted-foreground">{stat.title}</span>
                  <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center text-primary">
                    {stat.icon}
                  </div>
                </div>
                <div className="flex items-end gap-2">
                  <span className="text-3xl font-bold text-foreground">{stat.value}</span>
                  <span className="text-sm text-success mb-1">+{stat.change}</span>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* 标签切换 */}
        <div className="flex items-center gap-4 mb-6">
          <div className="flex gap-1 p-1 bg-muted rounded-lg">
            <Button
              variant={activeTab === 'workers' ? 'secondary' : 'ghost'}
              size="sm"
              onClick={() => setActiveTab('workers')}
              className="gap-2"
            >
              <Users className="h-4 w-4" />
              网格员管理
            </Button>
            <Button
              variant={activeTab === 'areas' ? 'secondary' : 'ghost'}
              size="sm"
              onClick={() => setActiveTab('areas')}
              className="gap-2"
            >
              <Grid3X3 className="h-4 w-4" />
              网格区域
            </Button>
          </div>
          
          <div className="flex-1" />
          
          {/* 搜索框 */}
          <div className="relative w-64">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <input
              type="text"
              placeholder="搜索网格员或区域..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-9 pr-4 py-2 rounded-lg border bg-background text-sm focus:outline-none focus:ring-2 focus:ring-primary"
            />
          </div>
          
          <Button variant="outline" size="sm">
            <Filter className="h-4 w-4 mr-2" />
            筛选
          </Button>
        </div>

        {/* 内容区域 */}
        {activeTab === 'workers' ? (
          <Card>
            <CardContent className="p-0">
              <div className="rounded-lg border overflow-hidden">
                <table className="w-full">
                  <thead className="bg-muted/50">
                    <tr>
                      <th className="px-4 py-3 text-left text-xs font-medium text-muted-foreground">网格员</th>
                      <th className="px-4 py-3 text-left text-xs font-medium text-muted-foreground">联系方式</th>
                      <th className="px-4 py-3 text-left text-xs font-medium text-muted-foreground">负责网格</th>
                      <th className="px-4 py-3 text-left text-xs font-medium text-muted-foreground">状态</th>
                      <th className="px-4 py-3 text-left text-xs font-medium text-muted-foreground">今日工单</th>
                      <th className="px-4 py-3 text-left text-xs font-medium text-muted-foreground">评分</th>
                      <th className="px-4 py-3 text-left text-xs font-medium text-muted-foreground">操作</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y">
                    {filteredWorkers.map((worker) => (
                      <tr key={worker.id} className="hover:bg-muted/30 transition-colors">
                        <td className="px-4 py-4">
                          <div className="flex items-center gap-3">
                            <div className="h-10 w-10 rounded-full gradient-primary flex items-center justify-center text-sm font-bold text-white">
                              {worker.avatar}
                            </div>
                            <div>
                              <div className="text-sm font-medium text-foreground">{worker.name}</div>
                              <div className="text-xs text-muted-foreground">入职 {worker.joinDate}</div>
                            </div>
                          </div>
                        </td>
                        <td className="px-4 py-4">
                          <div className="text-sm">
                            <div className="flex items-center gap-1 text-foreground">
                              <Phone className="h-3 w-3 text-muted-foreground" />
                              {worker.phone}
                            </div>
                            <div className="flex items-center gap-1 text-muted-foreground text-xs mt-1">
                              <Mail className="h-3 w-3" />
                              {worker.email}
                            </div>
                          </div>
                        </td>
                        <td className="px-4 py-4">
                          <div className="flex items-center gap-1 text-sm">
                            <MapPin className="h-4 w-4 text-primary" />
                            <span>{worker.grid}</span>
                          </div>
                        </td>
                        <td className="px-4 py-4">
                          {getStatusBadge(worker.status)}
                        </td>
                        <td className="px-4 py-4">
                          <div className="text-sm">
                            <span className="font-medium text-foreground">{worker.completedToday}</span>
                            <span className="text-muted-foreground"> / {worker.taskCount}</span>
                          </div>
                          <div className="w-20 h-1.5 bg-muted rounded-full mt-1.5 overflow-hidden">
                            <div 
                              className="h-full bg-primary rounded-full transition-all"
                              style={{ width: `${(worker.completedToday / worker.taskCount) * 100}%` }}
                            />
                          </div>
                        </td>
                        <td className="px-4 py-4">
                          <div className="flex items-center gap-1">
                            <span className="text-sm font-medium text-foreground">{worker.rating}</span>
                            <span className="text-warning">★</span>
                          </div>
                        </td>
                        <td className="px-4 py-4">
                          <div className="flex items-center gap-1">
                            <Button 
                              variant="ghost" 
                              size="sm"
                              className="h-8 w-8 p-0"
                              onClick={() => handleViewWorker(worker.name)}
                            >
                              <Eye className="h-4 w-4" />
                            </Button>
                            <Button 
                              variant="ghost" 
                              size="sm"
                              className="h-8 w-8 p-0"
                              onClick={() => handleEditWorker(worker.name)}
                            >
                              <Edit3 className="h-4 w-4" />
                            </Button>
                            <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                              <MoreHorizontal className="h-4 w-4" />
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
        ) : (
          <div className="grid grid-cols-3 gap-6">
            {/* 网格地图区域 */}
            <Card className="col-span-2">
              <CardHeader>
                <CardTitle className="text-base flex items-center gap-2">
                  <Map className="h-5 w-5" />
                  网格地图
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-3 gap-4 aspect-[4/3]">
                  {gridAreas.map((area) => (
                    <div 
                      key={area.id}
                      className={`rounded-xl border-2 p-4 ${area.color} cursor-pointer hover:shadow-md transition-all flex flex-col justify-between`}
                      onClick={() => addToast({ type: 'info', title: '查看网格', message: `正在查看 ${area.name} 详情...` })}
                    >
                      <div>
                        <h3 className="font-bold text-foreground">{area.name}</h3>
                        <p className="text-xs text-muted-foreground mt-1">幸福街道</p>
                      </div>
                      <div className="space-y-2 mt-4">
                        <div className="flex items-center justify-between text-sm">
                          <span className="text-muted-foreground">网格员</span>
                          <span className="font-medium">{area.workers}人</span>
                        </div>
                        <div className="flex items-center justify-between text-sm">
                          <span className="text-muted-foreground">居民</span>
                          <span className="font-medium">{area.residents.toLocaleString()}</span>
                        </div>
                        <div className="flex items-center justify-between text-sm">
                          <span className="text-muted-foreground">待处理</span>
                          <span className={`font-medium ${area.issues > 5 ? 'text-destructive' : area.issues > 2 ? 'text-warning' : 'text-success'}`}>
                            {area.issues}件
                          </span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* 网格统计 */}
            <Card>
              <CardHeader>
                <CardTitle className="text-base">网格概况</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">总网格数</span>
                    <span className="text-xl font-bold">6</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">覆盖居民</span>
                    <span className="text-xl font-bold">7,364</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">网格员配置</span>
                    <span className="text-xl font-bold">9人</span>
                  </div>
                </div>
                
                <div className="pt-4 border-t">
                  <h4 className="text-sm font-medium mb-3">问题分布</h4>
                  <div className="space-y-3">
                    <div className="flex items-center gap-3">
                      <div className="w-3 h-3 rounded-full bg-success" />
                      <span className="flex-1 text-sm">正常（≤2件）</span>
                      <span className="text-sm font-medium">3个</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="w-3 h-3 rounded-full bg-warning" />
                      <span className="flex-1 text-sm">关注（3-5件）</span>
                      <span className="text-sm font-medium">2个</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="w-3 h-3 rounded-full bg-destructive" />
                      <span className="flex-1 text-sm">警告（&gt;5件）</span>
                      <span className="text-sm font-medium">1个</span>
                    </div>
                  </div>
                </div>

                <Button className="w-full" variant="outline">
                  <Plus className="h-4 w-4 mr-2" />
                  新增网格
                </Button>
              </CardContent>
            </Card>
          </div>
        )}
      </main>
    </div>
  )
}
