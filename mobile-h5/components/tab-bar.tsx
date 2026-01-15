'use client'

import * as React from "react"
import { usePathname, useRouter } from "next/navigation"
import { cn } from "@/lib/utils"
import { Home, Sparkles, Camera, Gift, User } from "lucide-react"

const tabs = [
  { id: 'home', label: '首页', icon: Home, href: '/' },
  { id: 'ai', label: 'AI助手', icon: Sparkles, href: '/ai' },
  { id: 'report', label: '上报', icon: Camera, href: '/report', isCenter: true },
  { id: 'mall', label: '商城', icon: Gift, href: '/mall' },
  { id: 'me', label: '我的', icon: User, href: '/me' },
]

export function TabBar() {
  const router = useRouter()
  const pathname = usePathname()

  return (
    <nav className="tab-bar glass border-t border-slate-200/50 safe-area-bottom">
      <div className="flex items-center justify-around h-16 px-2">
        {tabs.map((tab) => {
          const isActive = pathname === tab.href || 
            (tab.href !== '/' && pathname.startsWith(tab.href))
          const Icon = tab.icon

          if (tab.isCenter) {
            return (
              <button
                key={tab.id}
                onClick={() => router.push(tab.href)}
                className="relative -mt-6 flex flex-col items-center justify-center"
              >
                <div className="h-14 w-14 rounded-full gradient-primary shadow-button flex items-center justify-center">
                  <Icon className="h-6 w-6 text-white" />
                </div>
                <span className="text-xs mt-1 text-slate-500">{tab.label}</span>
              </button>
            )
          }

          return (
            <button
              key={tab.id}
              onClick={() => router.push(tab.href)}
              className={cn(
                "flex flex-col items-center justify-center gap-1 px-3 py-2 rounded-xl transition-all",
                isActive && "text-primary"
              )}
            >
              <Icon className={cn(
                "h-6 w-6 transition-colors",
                isActive ? "text-primary" : "text-slate-400"
              )} />
              <span className={cn(
                "text-xs font-medium transition-colors",
                isActive ? "text-primary" : "text-slate-400"
              )}>
                {tab.label}
              </span>
            </button>
          )
        })}
      </div>
    </nav>
  )
}
