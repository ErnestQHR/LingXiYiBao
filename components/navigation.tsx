"use client"

import Link from "next/link"
import { usePathname, useRouter } from "next/navigation"
import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

export function Navigation() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [showNotifications, setShowNotifications] = useState(false)
  const pathname = usePathname()
  const router = useRouter()

  const [userRole, setUserRole] = useState<string>("student")
  const [userName, setUserName] = useState<string>("访客")
  const [userAccount, setUserAccount] = useState<string>("")
  const [userCampus, setUserCampus] = useState<string>("")
  const [isLoggedIn, setIsLoggedIn] = useState(false)

  useEffect(() => {
    const role = localStorage.getItem("userRole") || "student"
    const name = localStorage.getItem("userName") || "访客"
    const account = localStorage.getItem("userAccount") || ""
    const campus = localStorage.getItem("userCampus") || ""

    setUserRole(role)
    setUserName(name)
    setUserAccount(account)
    setUserCampus(campus)
    setIsLoggedIn(!!account)
  }, [pathname])

  const unreadNotifications = 2

  const isActive = (path: string) => {
    if (path === "/") {
      return pathname === "/"
    }
    return pathname?.startsWith(path)
  }

  const getLinkClasses = (path: string) => {
    const baseClasses = "text-sm font-medium transition-colors"
    if (isActive(path)) {
      return `${baseClasses} text-primary font-semibold`
    }
    return `${baseClasses} text-muted-foreground hover:text-foreground`
  }

  const getNavigationItems = () => {
    if (userRole === "admin") {
      return [
        { href: "/admin/home", label: "管理首页" },
        { href: "/admin/dashboard", label: "规则配置" },
        { href: "/admin/risk-management", label: "风控管理" },
        { href: "/admin/reimbursement-review", label: "报销审核" },
        { href: "/admin/data-dashboard", label: "数据大屏" },
        { href: "/admin/data-reports", label: "数据报表" },
      ]
    }

    return [
      { href: "/", label: "首页" },
      { href: "/reimbursement-upload", label: "报销申请" },
      { href: "/progress", label: "进度查询" },
      { href: "/records", label: "我的报销" },
      { href: "/health-assistant", label: "AI健康助手" },
      { href: "/help", label: "帮助中心" },
    ]
  }

  const navigationItems = getNavigationItems()

  const handleLogout = () => {
    localStorage.removeItem("userRole")
    localStorage.removeItem("userName")
    localStorage.removeItem("userAccount")
    localStorage.removeItem("userCampus")
    router.push("/login")
  }

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-card shadow-sm">
      <div className="container mx-auto px-4">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <Link href={userRole === "admin" ? "/admin/home" : "/"} className="flex items-center gap-2 md:gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary">
              <svg className="h-6 w-6 text-primary-foreground" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                />
              </svg>
            </div>
            <div className="min-w-0">
              <h1 className="whitespace-nowrap text-base font-bold text-foreground md:text-lg lg:text-xl">
                {userRole === "admin" ? "管理员控制台" : "灵犀医保"}
              </h1>
              <p className="hidden whitespace-nowrap text-xs text-muted-foreground md:block">AI驱动的智能理赔平台</p>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden items-center gap-6 lg:flex">
            {navigationItems.map((item) => (
              <Link key={item.href} href={item.href} className={getLinkClasses(item.href)}>
                {item.label}
              </Link>
            ))}
          </nav>

          {/* User Section */}
          <div className="flex items-center gap-2 md:gap-4">
            {isLoggedIn && (
              <DropdownMenu open={showNotifications} onOpenChange={setShowNotifications}>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" size="icon" className="relative">
                    <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"
                      />
                    </svg>
                    {unreadNotifications > 0 && (
                      <span className="absolute -right-1 -top-1 flex h-4 w-4 items-center justify-center rounded-full bg-destructive text-[10px] font-bold text-destructive-foreground">
                        {unreadNotifications}
                      </span>
                    )}
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-80">
                  <div className="px-3 py-2">
                    <h3 className="font-semibold">政策通知</h3>
                  </div>
                  <DropdownMenuSeparator />
                  <div className="max-h-96 overflow-y-auto">
                    {[
                      {
                        id: 1,
                        title: "2025年春季学期异地就诊报销范围调整",
                        date: "2025-01-15",
                        isRead: false,
                      },
                      {
                        id: 2,
                        title: "寒假期间急诊报销政策更新",
                        date: "2025-01-10",
                        isRead: false,
                      },
                      {
                        id: 3,
                        title: "医保系统维护通知",
                        date: "2025-01-05",
                        isRead: true,
                      },
                    ].map((notification) => (
                      <DropdownMenuItem key={notification.id} className="flex flex-col items-start gap-1 p-3">
                        <div className="flex w-full items-start justify-between gap-2">
                          <span className={`text-sm ${notification.isRead ? "text-muted-foreground" : "font-medium"}`}>
                            {notification.title}
                          </span>
                          {!notification.isRead && <span className="h-2 w-2 shrink-0 rounded-full bg-primary"></span>}
                        </div>
                        <span className="text-xs text-muted-foreground">{notification.date}</span>
                      </DropdownMenuItem>
                    ))}
                  </div>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem className="justify-center text-primary">查看全部通知</DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            )}

            {isLoggedIn ? (
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" className="hidden gap-2 md:flex">
                    <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/10 text-sm font-medium text-primary">
                      {userName.charAt(0)}
                    </div>
                    <div className="text-left text-sm">
                      <div className="font-medium">{userName}</div>
                      <div className="text-xs text-muted-foreground">
                        {userRole === "admin" ? userCampus : userAccount}
                      </div>
                    </div>
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-48">
                  <DropdownMenuItem asChild>
                    <Link href="/profile">个人中心</Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem asChild>
                    <Link href="/settings">账号设置</Link>
                  </DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem className="text-destructive" onClick={handleLogout}>
                    退出登录
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            ) : (
              <Button asChild variant="ghost" className="hidden md:flex">
                <Link href="/login">登录 / 注册</Link>
              </Button>
            )}

            {/* Mobile Menu Toggle */}
            <Button variant="ghost" size="icon" className="lg:hidden" onClick={() => setIsMenuOpen(!isMenuOpen)}>
              {isMenuOpen ? (
                <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              ) : (
                <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              )}
            </Button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <nav className="border-t border-border py-4 lg:hidden">
            <div className="flex flex-col gap-4">
              {navigationItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className={getLinkClasses(item.href)}
                  onClick={() => setIsMenuOpen(false)}
                >
                  {item.label}
                </Link>
              ))}
              {!isLoggedIn && (
                <Button asChild className="mt-2">
                  <Link href="/login" onClick={() => setIsMenuOpen(false)}>
                    登录 / 注册
                  </Link>
                </Button>
              )}
            </div>
          </nav>
        )}
      </div>
    </header>
  )
}
