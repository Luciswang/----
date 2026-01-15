'use client'

import * as React from "react"
import { Sidebar } from "@/components/sidebar"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { 
  Star, 
  Settings, 
  Plus,
  Edit,
  Trash2,
  Save,
  RotateCcw,
  ChevronRight,
  TrendingUp,
  TrendingDown,
  Scale,
  Shield,
  Users,
  Leaf,
  Heart,
  AlertTriangle,
  CheckCircle,
  Info,
  Sliders,
  BarChart3,
  PieChart
} from "lucide-react"
import { useToast } from "@/components/ui/toast"

// 评分维度数据
const scoreDimensions = [
  {
    id: 1,
    name: "遵纪守法",
    icon: <Scale className="h-5 w-5" />,
    weight: 30,
    color: "from-blue-500 to-blue-600",
    bgColor: "bg-blue-50",
    textColor: "text-blue-600",
    description: "法律法规遵守情况",
    addItems: ["参与志愿活动 +20", "见义勇为 +50", "配合执法 +10"],
    deductItems: ["违法违规记录 -50", "治安处罚 -30", "不文明行为 -10"]
  },
  {
    id: 2,
    name: "社区贡献",
    icon: <Users className="h-5 w-5" />,
    weight: 25,
    color: "from-emerald-500 to-emerald-600",
    bgColor: "bg-emerald-50",
    textColor: "text-emerald-600",
    description: "社区公共事务参与度",
    addItems: ["参与社区建设 +15", "志愿服务 +10", "积极建言献策 +5"],
    deductItems: ["拖欠物业费 -20", "破坏公共设施 -30", "不参与公共事务 -5"]
  },
  {
    id: 3,
    name: "环境卫生",
    icon: <Leaf className="h-5 w-5" />,
    weight: 20,
    color: "from-green-500 to-green-600",
    bgColor: "bg-green-50",
    textColor: "text-green-600",
    description: "环境保护与卫生习惯",
    addItems: ["垃圾分类优秀 +15", "美化环境 +10", "绿色出行 +5"],
    deductItems: ["乱扔垃圾 -15", "噪音扰民 -20", "不文明养宠 -10"]
  },
  {
    id: 4,
    name: "邻里和谐",
    icon: <Heart className="h-5 w-5" />,
    weight: 15,
    color: "from-pink-500 to-pink-600",
    bgColor: "bg-pink-50",
    textColor: "text-pink-600",
    description: "邻里关系与社区融洽度",
    addItems: ["邻里互助 +15", "调解纠纷 +10", "友善待人 +5"],
    deductItems: ["邻里纠纷 -15", "投诉较多 -10", "不友善行为 -5"]
  },
  {
    id: 5,
    name: "安全意识",
    icon: <AlertTriangle className="h-5 w-5" />,
    weight: 10,
    color: "from-amber-500 to-amber-600",
    bgColor: "bg-amber-50",
    textColor: "text-amber-600",
    description: "安全防范与应急能力",
    addItems: ["安全自查 +10", "上报隐患 +15", "参与演练 +5"],
    deductItems: ["安全隐患 -20", "消防违规 -30", "疏忽大意 -10"]
  }
]

// 信用等级数据
const creditLevels = [
  { level: "AAA", name: "信用极好", range: "950-1000", color: "bg-gradient-to-r from-yellow-400 to-amber-500", count: 156 },
  { level: "AA", name: "信用优秀", range: "900-949", color: "bg-gradient-to-r from-emerald-400 to-green-500", count: 423 },
  { level: "A", name: "信用良好", range: "800-899", color: "bg-gradient-to-r from-blue-400 to-blue-500", count: 892 },
  { level: "B", name: "信用一般", range: "700-799", color: "bg-gradient-to-r from-slate-400 to-slate-500", count: 654 },
  { level: "C", name: "信用较差", range: "600-699", color: "bg-gradient-to-r from-orange-400 to-orange-500", count: 187 },
  { level: "D", name: "信用极差", range: "0-599", color: "bg-gradient-to-r from-red-400 to-red-500", count: 32 }
]

export default function ScorePage() {
  const { addToast } = useToast()
  const [activeTab, setActiveTab] = React.useState<'dimensions' | 'levels' | 'rules'>('dimensions')
  const [selectedDimension, setSelectedDimension] = React.useState(scoreDimensions[0])
  const [editMode, setEditMode] = React.useState(false)

  const handleSave = () => {
    addToast({
      type: "success",
      title: "保存成功",
      message: "评分模型配置已更新",
    })
    setEditMode(false)
  }

  const totalWeight = scoreDimensions.reduce((sum, d) => sum + d.weight, 0)

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50/30 to-indigo-50/20">
      <Sidebar />
      
      <main className="ml-64 min-h-screen">
        {/* Header */}
        <header className="sticky top-0 z-40 bg-white/80 backdrop-blur-md border-b border-slate-200/60">
          <div className="px-8 py-5">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-2xl font-bold text-slate-900">信用评分模型</h1>
                <p className="text-sm text-slate-500 mt-1">配置信用评分维度、权重及等级划分规则</p>
              </div>
              <div className="flex items-center gap-3">
                {editMode ? (
                  <>
                    <Button variant="outline" onClick={() => setEditMode(false)}>
                      <RotateCcw className="h-4 w-4 mr-2" />
                      取消
                    </Button>
                    <Button onClick={handleSave}>
                      <Save className="h-4 w-4 mr-2" />
                      保存配置
                    </Button>
                  </>
                ) : (
                  <Button onClick={() => setEditMode(true)}>
                    <Settings className="h-4 w-4 mr-2" />
                    编辑模型
                  </Button>
                )}
              </div>
            </div>
          </div>
        </header>

        <div className="p-8">
          {/* 统计卡片 */}
          <div className="grid grid-cols-4 gap-6 mb-8">
            <Card className="bg-gradient-to-br from-blue-500 to-blue-600 text-white border-0 shadow-lg shadow-blue-500/20">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-blue-100 text-sm">评分维度</p>
                    <p className="text-3xl font-bold mt-1">5</p>
                    <p className="text-blue-200 text-xs mt-1">个评分指标</p>
                  </div>
                  <div className="h-14 w-14 rounded-2xl bg-white/20 flex items-center justify-center">
                    <PieChart className="h-7 w-7" />
                  </div>
                </div>
              </CardContent>
            </Card>
            
            <Card className="bg-gradient-to-br from-emerald-500 to-emerald-600 text-white border-0 shadow-lg shadow-emerald-500/20">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-emerald-100 text-sm">信用等级</p>
                    <p className="text-3xl font-bold mt-1">6</p>
                    <p className="text-emerald-200 text-xs mt-1">个等级划分</p>
                  </div>
                  <div className="h-14 w-14 rounded-2xl bg-white/20 flex items-center justify-center">
                    <BarChart3 className="h-7 w-7" />
                  </div>
                </div>
              </CardContent>
            </Card>
            
            <Card className="bg-gradient-to-br from-violet-500 to-violet-600 text-white border-0 shadow-lg shadow-violet-500/20">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-violet-100 text-sm">加分项</p>
                    <p className="text-3xl font-bold mt-1">15</p>
                    <p className="text-violet-200 text-xs mt-1">条加分规则</p>
                  </div>
                  <div className="h-14 w-14 rounded-2xl bg-white/20 flex items-center justify-center">
                    <TrendingUp className="h-7 w-7" />
                  </div>
                </div>
              </CardContent>
            </Card>
            
            <Card className="bg-gradient-to-br from-rose-500 to-rose-600 text-white border-0 shadow-lg shadow-rose-500/20">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-rose-100 text-sm">扣分项</p>
                    <p className="text-3xl font-bold mt-1">15</p>
                    <p className="text-rose-200 text-xs mt-1">条扣分规则</p>
                  </div>
                  <div className="h-14 w-14 rounded-2xl bg-white/20 flex items-center justify-center">
                    <TrendingDown className="h-7 w-7" />
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* 标签页切换 */}
          <div className="flex items-center gap-2 mb-6">
            <Button 
              variant={activeTab === 'dimensions' ? 'default' : 'outline'}
              onClick={() => setActiveTab('dimensions')}
              className="gap-2"
            >
              <Sliders className="h-4 w-4" />
              评分维度
            </Button>
            <Button 
              variant={activeTab === 'levels' ? 'default' : 'outline'}
              onClick={() => setActiveTab('levels')}
              className="gap-2"
            >
              <Star className="h-4 w-4" />
              等级划分
            </Button>
            <Button 
              variant={activeTab === 'rules' ? 'default' : 'outline'}
              onClick={() => setActiveTab('rules')}
              className="gap-2"
            >
              <Settings className="h-4 w-4" />
              评分规则
            </Button>
          </div>

          {/* 评分维度 */}
          {activeTab === 'dimensions' && (
            <div className="grid grid-cols-3 gap-6">
              {/* 维度列表 */}
              <div className="col-span-2 space-y-4">
                <Card>
                  <CardHeader className="pb-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <CardTitle className="text-lg">评分维度配置</CardTitle>
                        <CardDescription>配置各维度的权重占比，总权重必须为100%</CardDescription>
                      </div>
                      <div className={`px-3 py-1.5 rounded-lg text-sm font-medium ${totalWeight === 100 ? 'bg-emerald-50 text-emerald-600' : 'bg-red-50 text-red-600'}`}>
                        当前权重: {totalWeight}%
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    {scoreDimensions.map((dimension) => (
                      <div 
                        key={dimension.id}
                        onClick={() => setSelectedDimension(dimension)}
                        className={`p-5 rounded-xl border-2 transition-all cursor-pointer ${
                          selectedDimension.id === dimension.id 
                            ? 'border-primary bg-primary/5' 
                            : 'border-transparent bg-slate-50 hover:border-slate-200'
                        }`}
                      >
                        <div className="flex items-center gap-4">
                          <div className={`h-12 w-12 rounded-xl bg-gradient-to-br ${dimension.color} flex items-center justify-center text-white shadow-lg`}>
                            {dimension.icon}
                          </div>
                          <div className="flex-1">
                            <div className="flex items-center justify-between mb-2">
                              <h3 className="font-semibold text-slate-900">{dimension.name}</h3>
                              <div className="flex items-center gap-2">
                                <span className="text-2xl font-bold text-slate-900">{dimension.weight}%</span>
                                {editMode && (
                                  <div className="flex items-center gap-1">
                                    <button className="p-1 hover:bg-slate-200 rounded">
                                      <TrendingDown className="h-4 w-4 text-slate-400" />
                                    </button>
                                    <button className="p-1 hover:bg-slate-200 rounded">
                                      <TrendingUp className="h-4 w-4 text-slate-400" />
                                    </button>
                                  </div>
                                )}
                              </div>
                            </div>
                            <p className="text-sm text-slate-500 mb-3">{dimension.description}</p>
                            <div className="h-2 bg-slate-200 rounded-full overflow-hidden">
                              <div 
                                className={`h-full bg-gradient-to-r ${dimension.color} rounded-full transition-all duration-500`}
                                style={{ width: `${dimension.weight}%` }}
                              />
                            </div>
                          </div>
                          <ChevronRight className={`h-5 w-5 text-slate-400 transition-transform ${selectedDimension.id === dimension.id ? 'rotate-90' : ''}`} />
                        </div>
                      </div>
                    ))}
                  </CardContent>
                </Card>
              </div>

              {/* 维度详情 */}
              <div className="space-y-4">
                <Card className={`${selectedDimension.bgColor} border-0`}>
                  <CardHeader>
                    <div className="flex items-center gap-3">
                      <div className={`h-12 w-12 rounded-xl bg-gradient-to-br ${selectedDimension.color} flex items-center justify-center text-white shadow-lg`}>
                        {selectedDimension.icon}
                      </div>
                      <div>
                        <CardTitle className={selectedDimension.textColor}>{selectedDimension.name}</CardTitle>
                        <CardDescription>权重占比 {selectedDimension.weight}%</CardDescription>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div>
                      <div className="flex items-center gap-2 mb-3">
                        <TrendingUp className="h-4 w-4 text-emerald-500" />
                        <span className="text-sm font-medium text-slate-700">加分项</span>
                      </div>
                      <div className="space-y-2">
                        {selectedDimension.addItems.map((item, idx) => (
                          <div key={idx} className="flex items-center justify-between p-3 bg-white rounded-lg">
                            <span className="text-sm text-slate-600">{item.split(' ')[0]}</span>
                            <span className="text-sm font-semibold text-emerald-600">{item.split(' ')[1]}</span>
                          </div>
                        ))}
                        {editMode && (
                          <button className="w-full p-3 border-2 border-dashed border-slate-300 rounded-lg text-sm text-slate-500 hover:border-primary hover:text-primary transition-colors">
                            <Plus className="h-4 w-4 inline mr-1" />
                            添加加分项
                          </button>
                        )}
                      </div>
                    </div>
                    <div>
                      <div className="flex items-center gap-2 mb-3">
                        <TrendingDown className="h-4 w-4 text-red-500" />
                        <span className="text-sm font-medium text-slate-700">扣分项</span>
                      </div>
                      <div className="space-y-2">
                        {selectedDimension.deductItems.map((item, idx) => (
                          <div key={idx} className="flex items-center justify-between p-3 bg-white rounded-lg">
                            <span className="text-sm text-slate-600">{item.split(' ')[0]}</span>
                            <span className="text-sm font-semibold text-red-600">{item.split(' ')[1]}</span>
                          </div>
                        ))}
                        {editMode && (
                          <button className="w-full p-3 border-2 border-dashed border-slate-300 rounded-lg text-sm text-slate-500 hover:border-primary hover:text-primary transition-colors">
                            <Plus className="h-4 w-4 inline mr-1" />
                            添加扣分项
                          </button>
                        )}
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* 权重分布图 */}
                <Card>
                  <CardHeader className="pb-3">
                    <CardTitle className="text-sm">权重分布</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="relative h-48 flex items-center justify-center">
                      {/* 简化的饼图展示 */}
                      <div className="relative w-40 h-40">
                        <svg viewBox="0 0 100 100" className="transform -rotate-90">
                          {scoreDimensions.reduce((acc, dim, idx) => {
                            const offset = scoreDimensions.slice(0, idx).reduce((sum, d) => sum + d.weight, 0)
                            const colors = ['#3b82f6', '#10b981', '#22c55e', '#ec4899', '#f59e0b']
                            acc.push(
                              <circle
                                key={dim.id}
                                cx="50"
                                cy="50"
                                r="40"
                                fill="none"
                                stroke={colors[idx]}
                                strokeWidth="20"
                                strokeDasharray={`${dim.weight * 2.51} ${251 - dim.weight * 2.51}`}
                                strokeDashoffset={-offset * 2.51}
                                className="transition-all duration-500"
                              />
                            )
                            return acc
                          }, [] as React.ReactNode[])}
                        </svg>
                        <div className="absolute inset-0 flex items-center justify-center">
                          <div className="text-center">
                            <p className="text-2xl font-bold text-slate-900">1000</p>
                            <p className="text-xs text-slate-500">满分</p>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="grid grid-cols-2 gap-2 mt-4">
                      {scoreDimensions.map((dim) => (
                        <div key={dim.id} className="flex items-center gap-2 text-xs">
                          <div className={`w-3 h-3 rounded bg-gradient-to-r ${dim.color}`} />
                          <span className="text-slate-600">{dim.name}</span>
                          <span className="text-slate-900 font-medium ml-auto">{dim.weight}%</span>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          )}

          {/* 等级划分 */}
          {activeTab === 'levels' && (
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle>信用等级划分</CardTitle>
                    <CardDescription>根据信用评分划分不同等级，享受差异化权益</CardDescription>
                  </div>
                  {editMode && (
                    <Button variant="outline" size="sm">
                      <Plus className="h-4 w-4 mr-2" />
                      添加等级
                    </Button>
                  )}
                </div>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-3 gap-6">
                  {creditLevels.map((level, idx) => (
                    <div 
                      key={level.level}
                      className="relative p-6 rounded-2xl bg-white border border-slate-200 hover:shadow-lg transition-shadow group"
                    >
                      <div className={`absolute top-0 left-0 right-0 h-1.5 ${level.color} rounded-t-2xl`} />
                      <div className="flex items-start justify-between mb-4">
                        <div className={`h-14 w-14 rounded-2xl ${level.color} flex items-center justify-center text-white font-bold text-xl shadow-lg`}>
                          {level.level}
                        </div>
                        {editMode && (
                          <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                            <button className="p-1.5 hover:bg-slate-100 rounded-lg">
                              <Edit className="h-4 w-4 text-slate-400" />
                            </button>
                            <button className="p-1.5 hover:bg-red-50 rounded-lg">
                              <Trash2 className="h-4 w-4 text-red-400" />
                            </button>
                          </div>
                        )}
                      </div>
                      <h3 className="text-lg font-semibold text-slate-900 mb-1">{level.name}</h3>
                      <p className="text-sm text-slate-500 mb-4">分值范围: {level.range}</p>
                      <div className="flex items-center justify-between pt-4 border-t border-slate-100">
                        <span className="text-sm text-slate-500">当前人数</span>
                        <span className="text-lg font-bold text-slate-900">{level.count.toLocaleString()}</span>
                      </div>
                    </div>
                  ))}
                </div>

                {/* 等级分布统计 */}
                <div className="mt-8 p-6 bg-slate-50 rounded-xl">
                  <h4 className="text-sm font-medium text-slate-700 mb-4">等级分布统计</h4>
                  <div className="space-y-3">
                    {creditLevels.map((level) => {
                      const total = creditLevels.reduce((sum, l) => sum + l.count, 0)
                      const percentage = ((level.count / total) * 100).toFixed(1)
                      return (
                        <div key={level.level} className="flex items-center gap-4">
                          <div className={`h-8 w-12 rounded ${level.color} flex items-center justify-center text-white text-sm font-bold`}>
                            {level.level}
                          </div>
                          <div className="flex-1">
                            <div className="h-6 bg-slate-200 rounded-full overflow-hidden">
                              <div 
                                className={`h-full ${level.color} rounded-full transition-all duration-700`}
                                style={{ width: `${percentage}%` }}
                              />
                            </div>
                          </div>
                          <div className="w-20 text-right">
                            <span className="text-sm font-medium text-slate-900">{percentage}%</span>
                          </div>
                          <div className="w-24 text-right">
                            <span className="text-sm text-slate-500">{level.count.toLocaleString()}人</span>
                          </div>
                        </div>
                      )
                    })}
                  </div>
                </div>
              </CardContent>
            </Card>
          )}

          {/* 评分规则 */}
          {activeTab === 'rules' && (
            <div className="grid grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <div className="flex items-center gap-3">
                    <div className="h-10 w-10 rounded-xl bg-emerald-100 flex items-center justify-center">
                      <TrendingUp className="h-5 w-5 text-emerald-600" />
                    </div>
                    <div>
                      <CardTitle className="text-lg">加分规则</CardTitle>
                      <CardDescription>符合条件可获得信用加分</CardDescription>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="space-y-3">
                  {scoreDimensions.flatMap(dim => 
                    dim.addItems.map((item, idx) => ({
                      dimension: dim.name,
                      color: dim.textColor,
                      bgColor: dim.bgColor,
                      rule: item.split(' ')[0],
                      score: item.split(' ')[1]
                    }))
                  ).map((rule, idx) => (
                    <div key={idx} className="flex items-center justify-between p-4 bg-slate-50 rounded-xl hover:bg-emerald-50 transition-colors group">
                      <div className="flex items-center gap-3">
                        <CheckCircle className="h-5 w-5 text-emerald-500" />
                        <div>
                          <p className="text-sm font-medium text-slate-900">{rule.rule}</p>
                          <p className={`text-xs ${rule.color}`}>{rule.dimension}</p>
                        </div>
                      </div>
                      <span className="text-lg font-bold text-emerald-600">{rule.score}</span>
                    </div>
                  ))}
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <div className="flex items-center gap-3">
                    <div className="h-10 w-10 rounded-xl bg-red-100 flex items-center justify-center">
                      <TrendingDown className="h-5 w-5 text-red-600" />
                    </div>
                    <div>
                      <CardTitle className="text-lg">扣分规则</CardTitle>
                      <CardDescription>违反规定将扣除信用分</CardDescription>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="space-y-3">
                  {scoreDimensions.flatMap(dim => 
                    dim.deductItems.map((item, idx) => ({
                      dimension: dim.name,
                      color: dim.textColor,
                      bgColor: dim.bgColor,
                      rule: item.split(' ')[0],
                      score: item.split(' ')[1]
                    }))
                  ).map((rule, idx) => (
                    <div key={idx} className="flex items-center justify-between p-4 bg-slate-50 rounded-xl hover:bg-red-50 transition-colors group">
                      <div className="flex items-center gap-3">
                        <AlertTriangle className="h-5 w-5 text-red-500" />
                        <div>
                          <p className="text-sm font-medium text-slate-900">{rule.rule}</p>
                          <p className={`text-xs ${rule.color}`}>{rule.dimension}</p>
                        </div>
                      </div>
                      <span className="text-lg font-bold text-red-600">{rule.score}</span>
                    </div>
                  ))}
                </CardContent>
              </Card>
            </div>
          )}
        </div>
      </main>
    </div>
  )
}
