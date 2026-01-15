'use client'

import * as React from "react"
import { Sidebar } from "@/components/sidebar"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { 
  Gift,
  Star,
  ShoppingCart,
  Package,
  Ticket,
  Coffee,
  Wrench,
  Heart,
  Clock,
  CheckCircle,
  ChevronRight,
  Search,
  Filter,
  TrendingUp,
  Coins,
  History,
  Award,
  Sparkles,
  Tag,
  Percent,
  Box,
  Truck,
  Phone,
  Home
} from "lucide-react"
import { useToast } from "@/components/ui/toast"

// 商品分类
const categories = [
  { id: 'all', name: '全部', icon: <Box className="h-4 w-4" /> },
  { id: 'daily', name: '日用品', icon: <Package className="h-4 w-4" /> },
  { id: 'service', name: '服务券', icon: <Ticket className="h-4 w-4" /> },
  { id: 'food', name: '美食券', icon: <Coffee className="h-4 w-4" /> },
  { id: 'repair', name: '维修服务', icon: <Wrench className="h-4 w-4" /> },
  { id: 'welfare', name: '社区福利', icon: <Heart className="h-4 w-4" /> }
]

// 商品数据
const products = [
  {
    id: 1,
    name: "品牌洗衣液 2L",
    image: "🧴",
    points: 200,
    originalPoints: 280,
    category: "daily",
    stock: 156,
    sold: 423,
    hot: true,
    description: "品牌洗衣液，温和配方，适合全家使用"
  },
  {
    id: 2,
    name: "家政保洁服务券",
    image: "🧹",
    points: 500,
    originalPoints: 600,
    category: "service",
    stock: 50,
    sold: 89,
    hot: true,
    description: "2小时专业保洁服务，持证上门"
  },
  {
    id: 3,
    name: "社区超市代金券",
    image: "🛒",
    points: 100,
    originalPoints: null,
    category: "food",
    stock: 200,
    sold: 567,
    hot: false,
    description: "社区指定超市10元代金券"
  },
  {
    id: 4,
    name: "水电维修服务",
    image: "🔧",
    points: 300,
    originalPoints: 400,
    category: "repair",
    stock: 30,
    sold: 156,
    hot: false,
    description: "专业师傅上门，小型水电维修服务"
  },
  {
    id: 5,
    name: "社区健身房月卡",
    image: "💪",
    points: 800,
    originalPoints: 1000,
    category: "welfare",
    stock: 20,
    sold: 45,
    hot: true,
    description: "社区健身中心一个月使用权"
  },
  {
    id: 6,
    name: "品牌纸巾 10包装",
    image: "🧻",
    points: 150,
    originalPoints: null,
    category: "daily",
    stock: 300,
    sold: 892,
    hot: false,
    description: "柔软亲肤，湿水不易破"
  },
  {
    id: 7,
    name: "社区食堂餐券",
    image: "🍜",
    points: 50,
    originalPoints: null,
    category: "food",
    stock: 500,
    sold: 1234,
    hot: true,
    description: "社区食堂单餐券，营养实惠"
  },
  {
    id: 8,
    name: "管道疏通服务",
    image: "🚿",
    points: 400,
    originalPoints: 500,
    category: "repair",
    stock: 25,
    sold: 78,
    hot: false,
    description: "专业疏通下水管道，30分钟上门"
  },
  {
    id: 9,
    name: "社区活动优先权",
    image: "🎉",
    points: 200,
    originalPoints: null,
    category: "welfare",
    stock: 100,
    sold: 234,
    hot: false,
    description: "社区活动优先报名权益"
  },
  {
    id: 10,
    name: "品牌食用油 5L",
    image: "🫒",
    points: 350,
    originalPoints: 420,
    category: "daily",
    stock: 80,
    sold: 345,
    hot: false,
    description: "非转基因，健康好油"
  },
  {
    id: 11,
    name: "开锁服务券",
    image: "🔑",
    points: 250,
    originalPoints: 300,
    category: "repair",
    stock: 40,
    sold: 123,
    hot: false,
    description: "24小时开锁服务，持证上门"
  },
  {
    id: 12,
    name: "社区图书借阅卡",
    image: "📚",
    points: 100,
    originalPoints: null,
    category: "welfare",
    stock: 150,
    sold: 456,
    hot: false,
    description: "社区图书室年度借阅卡"
  }
]

// 兑换记录
const exchangeHistory = [
  { id: 1, name: "社区食堂餐券", points: 50, date: "2026-01-15 10:30", status: "已完成" },
  { id: 2, name: "品牌洗衣液 2L", points: 200, date: "2026-01-12 14:20", status: "配送中" },
  { id: 3, name: "家政保洁服务券", points: 500, date: "2026-01-08 09:15", status: "已使用" }
]

// 用户积分信息
const userPoints = {
  total: 2580,
  available: 1850,
  frozen: 200,
  expiring: 530,
  expiringDate: "2026-03-31"
}

export default function MallPage() {
  const { addToast } = useToast()
  const [activeCategory, setActiveCategory] = React.useState('all')
  const [selectedProduct, setSelectedProduct] = React.useState<any>(null)
  const [showExchange, setShowExchange] = React.useState(false)

  const filteredProducts = activeCategory === 'all' 
    ? products 
    : products.filter(p => p.category === activeCategory)

  const handleExchange = (product: any) => {
    if (userPoints.available < product.points) {
      addToast({
        type: "error",
        title: "积分不足",
        message: `兑换此商品需要 ${product.points} 积分，您当前可用积分为 ${userPoints.available}`,
      })
      return
    }
    setSelectedProduct(product)
    setShowExchange(true)
  }

  const confirmExchange = () => {
    addToast({
      type: "success",
      title: "兑换成功",
      message: `已成功兑换「${selectedProduct.name}」，消耗 ${selectedProduct.points} 积分`,
    })
    setShowExchange(false)
    setSelectedProduct(null)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-purple-50/20 to-pink-50/10">
      <Sidebar />
      
      <main className="ml-64 min-h-screen">
        {/* Header */}
        <header className="sticky top-0 z-40 bg-white/80 backdrop-blur-md border-b border-slate-200/60">
          <div className="px-8 py-5">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-2xl font-bold text-slate-900">积分商城</h1>
                <p className="text-sm text-slate-500 mt-1">使用信用积分兑换精选商品和服务</p>
              </div>
              <div className="flex items-center gap-3">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                  <input 
                    type="text"
                    placeholder="搜索商品..."
                    className="pl-10 pr-4 py-2 rounded-lg border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary w-64"
                  />
                </div>
                <Button variant="outline" className="gap-2">
                  <History className="h-4 w-4" />
                  兑换记录
                </Button>
                <Button variant="outline" className="gap-2">
                  <ShoppingCart className="h-4 w-4" />
                  购物车
                </Button>
              </div>
            </div>
          </div>
        </header>

        <div className="p-8">
          {/* 积分卡片 */}
          <div className="grid grid-cols-4 gap-6 mb-8">
            <Card className="col-span-2 bg-gradient-to-br from-violet-500 via-purple-500 to-fuchsia-500 text-white border-0 shadow-xl shadow-purple-500/25 overflow-hidden relative">
              <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2" />
              <div className="absolute bottom-0 left-0 w-48 h-48 bg-white/5 rounded-full translate-y-1/2 -translate-x-1/2" />
              <CardContent className="p-8 relative">
                <div className="flex items-start justify-between">
                  <div>
                    <p className="text-purple-200 text-sm flex items-center gap-2">
                      <Coins className="h-4 w-4" />
                      可用积分
                    </p>
                    <p className="text-5xl font-bold mt-2">{userPoints.available.toLocaleString()}</p>
                    <div className="flex items-center gap-4 mt-4">
                      <div className="text-sm">
                        <span className="text-purple-200">累计获得</span>
                        <span className="ml-2 font-semibold">{userPoints.total.toLocaleString()}</span>
                      </div>
                      <div className="text-sm">
                        <span className="text-purple-200">冻结中</span>
                        <span className="ml-2 font-semibold">{userPoints.frozen}</span>
                      </div>
                    </div>
                  </div>
                  <div className="h-20 w-20 rounded-2xl bg-white/20 flex items-center justify-center backdrop-blur-sm">
                    <Gift className="h-10 w-10" />
                  </div>
                </div>
                <div className="mt-6 p-4 bg-white/10 rounded-xl backdrop-blur-sm">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Clock className="h-4 w-4 text-amber-300" />
                      <span className="text-sm">
                        <span className="text-amber-200">{userPoints.expiring}</span> 积分将于 {userPoints.expiringDate} 过期
                      </span>
                    </div>
                    <Button size="sm" variant="secondary" className="bg-white/20 hover:bg-white/30 text-white border-0">
                      立即使用
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
            
            <Card className="bg-gradient-to-br from-emerald-500 to-teal-600 text-white border-0 shadow-lg shadow-emerald-500/20 overflow-hidden relative">
              <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2" />
              <CardContent className="p-6 relative">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-emerald-100 text-sm">本月获得</p>
                    <p className="text-3xl font-bold mt-1">+580</p>
                    <p className="text-emerald-200 text-xs mt-1 flex items-center gap-1">
                      <TrendingUp className="h-3 w-3" />
                      较上月 +12%
                    </p>
                  </div>
                  <div className="h-14 w-14 rounded-2xl bg-white/20 flex items-center justify-center">
                    <TrendingUp className="h-7 w-7" />
                  </div>
                </div>
              </CardContent>
            </Card>
            
            <Card className="bg-gradient-to-br from-orange-500 to-amber-600 text-white border-0 shadow-lg shadow-orange-500/20 overflow-hidden relative">
              <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2" />
              <CardContent className="p-6 relative">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-orange-100 text-sm">已兑换</p>
                    <p className="text-3xl font-bold mt-1">12</p>
                    <p className="text-orange-200 text-xs mt-1 flex items-center gap-1">
                      <Package className="h-3 w-3" />
                      共消耗 3,250 积分
                    </p>
                  </div>
                  <div className="h-14 w-14 rounded-2xl bg-white/20 flex items-center justify-center">
                    <Award className="h-7 w-7" />
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* 分类导航 */}
          <div className="flex items-center gap-3 mb-6 overflow-x-auto pb-2">
            {categories.map((cat) => (
              <Button
                key={cat.id}
                variant={activeCategory === cat.id ? 'default' : 'outline'}
                onClick={() => setActiveCategory(cat.id)}
                className="gap-2 whitespace-nowrap"
              >
                {cat.icon}
                {cat.name}
              </Button>
            ))}
          </div>

          {/* 商品列表 */}
          <div className="grid grid-cols-4 gap-6">
            {filteredProducts.map((product) => (
              <Card 
                key={product.id} 
                className="group overflow-hidden hover:shadow-xl transition-all duration-300 hover:-translate-y-1 cursor-pointer"
                onClick={() => setSelectedProduct(product)}
              >
                <div className="relative aspect-square bg-gradient-to-br from-slate-100 to-slate-50 flex items-center justify-center">
                  <span className="text-7xl group-hover:scale-110 transition-transform duration-300">
                    {product.image}
                  </span>
                  {product.hot && (
                    <div className="absolute top-3 left-3 px-2 py-1 bg-gradient-to-r from-red-500 to-orange-500 text-white text-xs font-semibold rounded-full flex items-center gap-1">
                      <Sparkles className="h-3 w-3" />
                      热门
                    </div>
                  )}
                  {product.originalPoints && (
                    <div className="absolute top-3 right-3 px-2 py-1 bg-gradient-to-r from-emerald-500 to-teal-500 text-white text-xs font-semibold rounded-full flex items-center gap-1">
                      <Percent className="h-3 w-3" />
                      特惠
                    </div>
                  )}
                  <div className="absolute bottom-0 left-0 right-0 p-3 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity">
                    <Button 
                      size="sm" 
                      className="w-full bg-white text-slate-900 hover:bg-slate-100"
                      onClick={(e) => {
                        e.stopPropagation()
                        handleExchange(product)
                      }}
                    >
                      立即兑换
                    </Button>
                  </div>
                </div>
                <CardContent className="p-4">
                  <h3 className="font-semibold text-slate-900 mb-2 line-clamp-1">{product.name}</h3>
                  <p className="text-xs text-slate-500 mb-3 line-clamp-2">{product.description}</p>
                  <div className="flex items-end justify-between">
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-xl font-bold text-primary">{product.points}</span>
                        <span className="text-sm text-slate-400">积分</span>
                      </div>
                      {product.originalPoints && (
                        <span className="text-xs text-slate-400 line-through">{product.originalPoints} 积分</span>
                      )}
                    </div>
                    <div className="text-right">
                      <p className="text-xs text-slate-400">库存 {product.stock}</p>
                      <p className="text-xs text-emerald-600">已兑 {product.sold}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* 最近兑换 */}
          <Card className="mt-8">
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle className="text-lg flex items-center gap-2">
                  <History className="h-5 w-5 text-slate-500" />
                  最近兑换记录
                </CardTitle>
                <Button variant="ghost" size="sm" className="gap-1">
                  查看全部
                  <ChevronRight className="h-4 w-4" />
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <div className="divide-y divide-slate-100">
                {exchangeHistory.map((record) => (
                  <div key={record.id} className="flex items-center justify-between py-4">
                    <div className="flex items-center gap-4">
                      <div className="h-12 w-12 rounded-xl bg-gradient-to-br from-purple-100 to-pink-100 flex items-center justify-center">
                        <Gift className="h-6 w-6 text-purple-600" />
                      </div>
                      <div>
                        <h4 className="font-medium text-slate-900">{record.name}</h4>
                        <p className="text-sm text-slate-500">{record.date}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <span className="text-lg font-semibold text-primary">-{record.points}</span>
                      <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                        record.status === '已完成' ? 'bg-emerald-100 text-emerald-700' :
                        record.status === '配送中' ? 'bg-blue-100 text-blue-700' :
                        'bg-slate-100 text-slate-700'
                      }`}>
                        {record.status}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* 兑换确认弹窗 */}
        {showExchange && selectedProduct && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm">
            <Card className="w-full max-w-md mx-4 shadow-2xl">
              <CardHeader className="text-center pb-2">
                <div className="h-20 w-20 mx-auto rounded-2xl bg-gradient-to-br from-purple-100 to-pink-100 flex items-center justify-center mb-4">
                  <span className="text-5xl">{selectedProduct.image}</span>
                </div>
                <CardTitle className="text-xl">{selectedProduct.name}</CardTitle>
                <CardDescription>{selectedProduct.description}</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="p-4 bg-slate-50 rounded-xl space-y-3">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-slate-500">所需积分</span>
                    <span className="font-semibold text-slate-900">{selectedProduct.points} 积分</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-slate-500">当前可用</span>
                    <span className="font-semibold text-emerald-600">{userPoints.available} 积分</span>
                  </div>
                  <div className="pt-3 border-t border-slate-200 flex items-center justify-between text-sm">
                    <span className="text-slate-500">兑换后剩余</span>
                    <span className="font-semibold text-primary">{userPoints.available - selectedProduct.points} 积分</span>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <Button variant="outline" className="flex-1" onClick={() => setShowExchange(false)}>
                    取消
                  </Button>
                  <Button className="flex-1 bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600" onClick={confirmExchange}>
                    确认兑换
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        )}
      </main>
    </div>
  )
}
