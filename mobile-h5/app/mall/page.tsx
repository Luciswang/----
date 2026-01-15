'use client'

import * as React from "react"
import { useRouter } from "next/navigation"
import { cn } from "@/lib/utils"
import { TabBar } from "@/components/tab-bar"
import {
  ChevronRight,
  Gift,
  Star,
  ShoppingBag,
  Ticket,
  Coffee,
  Smartphone,
  Shirt,
  Check,
  X
} from "lucide-react"

// 商品分类
const categories = [
  { id: 'all', label: '全部' },
  { id: 'daily', label: '生活用品' },
  { id: 'food', label: '食品饮料' },
  { id: 'voucher', label: '优惠券' },
  { id: 'service', label: '便民服务' },
]

// 商品数据
const products = [
  { id: 1, name: '洗衣液 2L装', image: '🧴', points: 200, stock: 50, category: 'daily' },
  { id: 2, name: '纸巾 10包装', image: '🧻', points: 80, stock: 100, category: 'daily' },
  { id: 3, name: '咖啡券 星巴克', image: '☕', points: 150, stock: 30, category: 'voucher' },
  { id: 4, name: '话费充值 10元', image: '📱', points: 100, stock: 999, category: 'service' },
  { id: 5, name: '牛奶 整箱', image: '🥛', points: 300, stock: 20, category: 'food' },
  { id: 6, name: '超市购物券 50元', image: '🛒', points: 500, stock: 15, category: 'voucher' },
  { id: 7, name: '洗手液 500ml', image: '🧼', points: 60, stock: 80, category: 'daily' },
  { id: 8, name: '雨伞 折叠款', image: '☔', points: 180, stock: 40, category: 'daily' },
]

export default function MallPage() {
  const router = useRouter()
  const [activeCategory, setActiveCategory] = React.useState('all')
  const [userPoints] = React.useState(1280)
  const [showModal, setShowModal] = React.useState(false)
  const [selectedProduct, setSelectedProduct] = React.useState<typeof products[0] | null>(null)
  const [exchangeSuccess, setExchangeSuccess] = React.useState(false)

  const filteredProducts = activeCategory === 'all' 
    ? products 
    : products.filter(p => p.category === activeCategory)

  const handleExchange = (product: typeof products[0]) => {
    setSelectedProduct(product)
    setShowModal(true)
  }

  const confirmExchange = () => {
    setExchangeSuccess(true)
    setTimeout(() => {
      setShowModal(false)
      setExchangeSuccess(false)
      setSelectedProduct(null)
    }, 2000)
  }

  return (
    <div className="min-h-screen bg-slate-50 pb-24">
      {/* 顶部积分信息 */}
      <div className="gradient-primary pt-12 pb-20 px-4 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-40 h-40 rounded-full bg-white/10 -translate-y-1/2 translate-x-1/4" />
        
        <div className="relative">
          <div className="flex items-center gap-2 text-white/80 text-sm mb-2">
            <Gift className="h-4 w-4" />
            <span>我的积分</span>
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-4xl font-bold text-white">{userPoints}</span>
            <span className="text-white/60 text-sm">可用</span>
          </div>
          <button 
            onClick={() => router.push('/points/history')}
            className="flex items-center gap-1 mt-3 text-sm text-white/80"
          >
            积分明细
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* 分类标签 */}
      <div className="sticky top-0 z-40 bg-white shadow-sm -mt-8 rounded-t-3xl">
        <div className="flex overflow-x-auto px-4 py-3 gap-2 scrollbar-hide">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={cn(
                "flex-shrink-0 px-4 py-2 rounded-full text-sm font-medium transition-all",
                activeCategory === cat.id
                  ? "gradient-primary text-white shadow-button"
                  : "bg-slate-100 text-slate-600"
              )}
            >
              {cat.label}
            </button>
          ))}
        </div>
      </div>

      {/* 商品列表 */}
      <div className="px-4 py-4">
        <div className="grid grid-cols-2 gap-3">
          {filteredProducts.map((product) => {
            const canExchange = userPoints >= product.points
            return (
              <div
                key={product.id}
                className="bg-white rounded-2xl overflow-hidden shadow-card"
              >
                <div className="h-28 bg-gradient-to-br from-slate-50 to-slate-100 flex items-center justify-center text-5xl">
                  {product.image}
                </div>
                <div className="p-3">
                  <h3 className="font-medium text-slate-900 text-sm mb-2 truncate">{product.name}</h3>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-1">
                      <Star className="h-4 w-4 text-amber-500" />
                      <span className="text-primary font-bold">{product.points}</span>
                      <span className="text-xs text-slate-400">积分</span>
                    </div>
                  </div>
                  <button
                    onClick={() => handleExchange(product)}
                    disabled={!canExchange}
                    className={cn(
                      "w-full mt-3 py-2 rounded-lg text-sm font-medium transition-all",
                      canExchange
                        ? "gradient-primary text-white"
                        : "bg-slate-100 text-slate-400"
                    )}
                  >
                    {canExchange ? '立即兑换' : '积分不足'}
                  </button>
                </div>
              </div>
            )
          })}
        </div>
      </div>

      {/* 兑换确认弹窗 */}
      {showModal && selectedProduct && (
        <div className="fixed inset-0 z-50 flex items-end justify-center">
          <div className="absolute inset-0 bg-black/50" onClick={() => !exchangeSuccess && setShowModal(false)} />
          <div className="relative bg-white rounded-t-3xl w-full max-w-md p-6 animate-slide-up safe-area-bottom">
            {exchangeSuccess ? (
              <div className="text-center py-8">
                <div className="h-16 w-16 rounded-full bg-emerald-100 flex items-center justify-center mx-auto mb-4">
                  <Check className="h-8 w-8 text-emerald-500" />
                </div>
                <h3 className="text-lg font-bold text-slate-900 mb-2">兑换成功</h3>
                <p className="text-sm text-slate-500">请前往"我的-我的兑换"查看</p>
              </div>
            ) : (
              <>
                <button
                  onClick={() => setShowModal(false)}
                  className="absolute top-4 right-4 p-2"
                >
                  <X className="h-5 w-5 text-slate-400" />
                </button>
                <h3 className="text-lg font-bold text-slate-900 mb-6">确认兑换</h3>
                <div className="flex items-center gap-4 p-4 bg-slate-50 rounded-xl mb-6">
                  <div className="h-16 w-16 rounded-xl bg-white flex items-center justify-center text-3xl shadow-sm">
                    {selectedProduct.image}
                  </div>
                  <div>
                    <h4 className="font-medium text-slate-900">{selectedProduct.name}</h4>
                    <div className="flex items-center gap-1 mt-1">
                      <Star className="h-4 w-4 text-amber-500" />
                      <span className="text-primary font-bold">{selectedProduct.points}</span>
                      <span className="text-xs text-slate-400">积分</span>
                    </div>
                  </div>
                </div>
                <div className="flex items-center justify-between text-sm mb-6">
                  <span className="text-slate-500">当前积分</span>
                  <span className="font-bold text-slate-900">{userPoints}</span>
                </div>
                <div className="flex items-center justify-between text-sm mb-6">
                  <span className="text-slate-500">兑换后剩余</span>
                  <span className="font-bold text-primary">{userPoints - selectedProduct.points}</span>
                </div>
                <button
                  onClick={confirmExchange}
                  className="w-full h-12 rounded-xl gradient-primary text-white font-semibold shadow-button"
                >
                  确认兑换
                </button>
              </>
            )}
          </div>
        </div>
      )}

      <TabBar />
    </div>
  )
}
