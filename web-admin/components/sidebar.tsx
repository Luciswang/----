'use client'

import * as React from "react"
import { useRouter, usePathname } from "next/navigation"
import { cn } from "@/lib/utils"
import { 
  LayoutDashboard, 
  FileText, 
  Users, 
  Settings, 
  UserCircle,
  Star,
  Gift,
  AlertTriangle,
  BarChart3,
  Shield,
  ChevronDown,
  ChevronRight,
  LogOut,
  Bell,
  Search,
  Award,
  TrendingUp,
  History,
  FileSearch,
  MapPin,
  ClipboardList,
  Route,
  Megaphone,
  Calendar,
  Sparkles,
  Brain
} from "lucide-react"

interface NavItem {
  id: string
  label: string
  icon: React.ReactNode
  badge?: string | number
  href?: string
  children?: { id: string; label: string; href: string }[]
}

interface SidebarProps {
  userName?: string
  userRole?: string
}

// 路由映射配置
const navItems: NavItem[] = [
  {
    id: "dashboard",
    label: "信用总览",
    icon: <LayoutDashboard className="h-5 w-5" />,
    badge: "实时",
    href: "/"
  },
  {
    id: "ai-assistant",
    label: "AI 智能助手",
    icon: <Sparkles className="h-5 w-5" />,
    badge: "NEW",
    href: "/ai-assistant"
  },
  {
    id: "community",
    label: "社区治理",
    icon: <MapPin className="h-5 w-5" />,
    badge: 24,
    children: [
      { id: "grid-management", label: "网格管理", href: "/grid" },
      { id: "work-orders", label: "工单管理", href: "/orders" },
      { id: "ai-orders", label: "AI智能工单", href: "/ai-orders" },
      { id: "patrol", label: "巡查管理", href: "/patrol" },
      { id: "activities", label: "活动运营", href: "/activities" }
    ]
  },
  {
    id: "credit-archive",
    label: "信用档案",
    icon: <UserCircle className="h-5 w-5" />,
    badge: 2856,
    children: [
      { id: "archive-personal", label: "个人档案", href: "/archive/personal" },
      { id: "archive-enterprise", label: "企业档案", href: "/archive/enterprise" },
      { id: "archive-merchant", label: "商户档案", href: "/archive/merchant" }
    ]
  },
  {
    id: "credit-score",
    label: "信用评分",
    icon: <Star className="h-5 w-5" />,
    href: "/score"
  },
  {
    id: "credit-points",
    label: "信用积分",
    icon: <Gift className="h-5 w-5" />,
    badge: 128,
    children: [
      { id: "points-records", label: "积分记录", href: "/points" },
      { id: "points-mall", label: "积分商城", href: "/mall" }
    ]
  },
  {
    id: "credit-warning",
    label: "信用预警",
    icon: <AlertTriangle className="h-5 w-5" />,
    badge: 7,
    children: [
      { id: "ai-warning", label: "AI风险预警", href: "/ai-warning" },
      { id: "warning-list", label: "预警列表", href: "/warning" },
      { id: "honor-list", label: "红黑榜公示", href: "/honor" }
    ]
  },
  {
    id: "analytics",
    label: "数据大屏",
    icon: <BarChart3 className="h-5 w-5" />,
    href: "/dashboard"
  },
  {
    id: "settings",
    label: "系统设置",
    icon: <Settings className="h-5 w-5" />,
    href: "/settings"
  }
]

// 根据路径获取当前激活的导航项
function getActiveItemFromPath(pathname: string): { parentId: string | null; childId: string | null } {
  for (const item of navItems) {
    if (item.href === pathname) {
      return { parentId: item.id, childId: null }
    }
    if (item.children) {
      for (const child of item.children) {
        if (child.href === pathname || pathname.startsWith(child.href + '/')) {
          return { parentId: item.id, childId: child.id }
        }
      }
    }
  }
  // 处理动态路由如 /archive/[id]
  if (pathname.startsWith('/archive/')) {
    return { parentId: 'credit-archive', childId: 'archive-personal' }
  }
  return { parentId: 'dashboard', childId: null }
}

export function Sidebar({ userName = "张建国", userRole = "信用管理员" }: SidebarProps) {
  const router = useRouter()
  const pathname = usePathname()
  const { parentId: activeParent, childId: activeChild } = getActiveItemFromPath(pathname)
  
  const [expandedItems, setExpandedItems] = React.useState<string[]>(() => {
    // 默认展开包含当前路由的父级菜单
    const expanded: string[] = []
    if (activeParent) {
      const parentItem = navItems.find(item => item.id === activeParent)
      if (parentItem?.children) {
        expanded.push(activeParent)
      }
    }
    return expanded
  })

  const toggleExpand = (id: string) => {
    setExpandedItems(prev => 
      prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]
    )
  }

  const handleNavigate = (href: string) => {
    router.push(href)
  }

  const isParentActive = (item: NavItem) => {
    return item.id === activeParent
  }

  const isChildActive = (childId: string) => {
    return childId === activeChild
  }

  return (
    <aside className="fixed left-0 top-0 z-50 h-screen w-64 bg-gradient-to-b from-primary to-primary/90 text-primary-foreground flex flex-col shadow-xl">
      {/* Logo Header */}
      <div className="px-5 py-6 border-b border-white/10">
        <div className="flex items-center gap-3">
          <div className="h-10 w-10 rounded-lg bg-white/20 flex items-center justify-center backdrop-blur-sm">
            <Shield className="h-6 w-6" />
          </div>
          <div>
            <h1 className="text-lg font-bold">信用社区</h1>
            <p className="text-xs text-white/70">信用管理平台</p>
          </div>
        </div>
      </div>

      {/* Search Bar */}
      <div className="px-3 py-4 border-b border-white/10">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-white/50" />
          <input 
            type="text"
            placeholder="搜索档案、评分..."
            className="w-full pl-9 pr-4 py-2 rounded-lg bg-white/10 text-sm placeholder:text-white/50 focus:bg-white/20 focus:outline-none transition-colors"
          />
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 overflow-y-auto py-4 px-3">
        <div className="space-y-1">
          {navItems.map((item) => (
            <div key={item.id}>
              <button
                onClick={() => {
                  if (item.children) {
                    toggleExpand(item.id)
                  } else if (item.href) {
                    handleNavigate(item.href)
                  }
                }}
                className={cn(
                  "w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-all duration-200",
                  isParentActive(item)
                    ? "bg-white text-primary shadow-md"
                    : "text-white/80 hover:bg-white/10 hover:text-white"
                )}
              >
                {item.icon}
                <span className="flex-1 text-left">{item.label}</span>
                {item.badge && (
                  <span className={cn(
                    "px-2 py-0.5 rounded-full text-xs font-semibold",
                    isParentActive(item)
                      ? "bg-primary/10 text-primary"
                      : "bg-white/20 text-white"
                  )}>
                    {item.badge}
                  </span>
                )}
                {item.children && (
                  expandedItems.includes(item.id) 
                    ? <ChevronDown className="h-4 w-4" />
                    : <ChevronRight className="h-4 w-4" />
                )}
              </button>
              {item.children && expandedItems.includes(item.id) && (
                <div className="ml-4 mt-1 space-y-1">
                  {item.children.map((child) => (
                    <button
                      key={child.id}
                      onClick={() => handleNavigate(child.href)}
                      className={cn(
                        "w-full flex items-center gap-2 px-4 py-2 rounded-lg text-sm transition-colors",
                        isChildActive(child.id)
                          ? "bg-white/20 text-white"
                          : "text-white/60 hover:bg-white/10 hover:text-white"
                      )}
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-current" />
                      {child.label}
                    </button>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      </nav>

      {/* User Profile */}
      <div className="p-4 border-t border-white/10">
        <div className="flex items-center gap-3">
          <div className="h-10 w-10 rounded-full bg-white/20 flex items-center justify-center text-sm font-bold">
            {userName.charAt(0)}
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium truncate">{userName}</p>
            <p className="text-xs text-white/60 truncate">{userRole}</p>
          </div>
          <button className="p-2 rounded-lg hover:bg-white/10 transition-colors">
            <LogOut className="h-4 w-4" />
          </button>
        </div>
      </div>
    </aside>
  )
}
