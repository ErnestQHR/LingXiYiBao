"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from "recharts"

export default function AdminHome() {
  const router = useRouter()
  const [adminName, setAdminName] = useState("")
  const [campus, setCampus] = useState("")

  useEffect(() => {
    const name = localStorage.getItem("userName") || "管理员"
    const userCampus = localStorage.getItem("userCampus") || ""
    setAdminName(name)
    setCampus(userCampus)
  }, [])

  const getGreeting = () => {
    const hour = new Date().getHours()
    if (hour < 12) return "上午好"
    if (hour < 18) return "下午好"
    return "晚上好"
  }

  const trendData = [
    { date: "10.8", reimbursements: 58, interceptions: 8 }, // National Day aftermath - high peak
    { date: "10.9", reimbursements: 45, interceptions: 6 },
    { date: "10.10", reimbursements: 32, interceptions: 4 },
    { date: "10.11", reimbursements: 28, interceptions: 3 },
    { date: "10.12", reimbursements: 22, interceptions: 2 }, // Weekday low
    { date: "10.13", reimbursements: 18, interceptions: 1 }, // Weekend
    { date: "10.14", reimbursements: 20, interceptions: 2 }, // Weekend
  ]

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8">
        {/* Welcome Section */}
        <div className="mb-8 flex items-center justify-between rounded-lg bg-card p-6 shadow-sm">
          <div>
            <h1 className="text-xl font-bold text-primary">
              {adminName} {getGreeting()}，欢迎回到灵犀医保管理后台
            </h1>
            <p className="mt-2 text-sm text-muted-foreground">
              所属高校：<span className="font-medium text-foreground">{campus}</span> | 今日报销待审核：
              <span className="font-medium text-orange-600">12 条</span> | 高风险记录：
              <span className="font-medium text-orange-600">3 条</span>
            </p>
          </div>
          <div className="flex gap-4">
            <Button variant="ghost" size="sm">
              修改密码
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={() => {
                localStorage.clear()
                router.push("/login")
              }}
            >
              退出登录
            </Button>
          </div>
        </div>

        {/* Core Data Dashboard */}
        <div className="mx-auto max-w-7xl space-y-6">
          {/* 2x2 Grid Cards */}
          <div className="grid gap-6 md:grid-cols-2">
            {/* To-do Items Card */}
            <Card className="shadow-sm">
              <CardHeader>
                <CardTitle className="text-base">今日待办</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <Link
                  href="/admin/reimbursement-review"
                  className="flex items-center justify-between rounded-lg border border-border p-3 transition-colors hover:bg-accent"
                >
                  <span className="text-sm">待审核报销：12 条</span>
                  <span className="text-xs text-primary">点击处理 →</span>
                </Link>
                <Link
                  href="/admin/risk-management"
                  className="flex items-center justify-between rounded-lg border border-border p-3 transition-colors hover:bg-accent"
                >
                  <span className="text-sm">待确认可疑记录：3 条</span>
                  <span className="text-xs text-primary">点击核查 →</span>
                </Link>
                <Link
                  href="/admin/dashboard"
                  className="flex items-center justify-between rounded-lg border border-border p-3 transition-colors hover:bg-accent"
                >
                  <span className="text-sm">待配置新班级规则：2 条</span>
                  <span className="text-xs text-primary">点击配置 →</span>
                </Link>
              </CardContent>
            </Card>

            {/* Reimbursement Overview Card */}
            <Card className="shadow-sm">
              <CardHeader>
                <CardTitle className="text-base">本月报销总览</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">总次数</span>
                  <div className="text-right">
                    <span className="text-lg font-semibold">1286 次</span>
                    <span className="ml-2 text-xs text-green-600">+12.5%</span>
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">总金额</span>
                  <div className="text-right">
                    <span className="text-lg font-semibold">86.52 万元</span>
                    <span className="ml-2 text-xs text-green-600">+8.3%</span>
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">平均单次</span>
                  <div className="text-right">
                    <span className="text-lg font-semibold">672.8 元</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* AI Fraud Control Card */}
            <Card className="shadow-sm">
              <CardHeader>
                <CardTitle className="text-base">AI 风控效果</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">拦截次数</span>
                  <span className="text-lg font-semibold">42 次</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">拦截率</span>
                  <span className="text-lg font-semibold text-orange-600">3.26%</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">识别准确率</span>
                  <span className="text-lg font-semibold text-green-600">92.3%</span>
                </div>
              </CardContent>
            </Card>

            {/* Class Ranking Card */}
            <Card className="shadow-sm">
              <CardHeader>
                <CardTitle className="text-base">班级报销次数 TOP3</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex items-center justify-between rounded-lg border border-border p-2 transition-colors hover:bg-accent">
                  <span className="text-sm">1. 2023级计算机1班</span>
                  <span className="text-sm font-semibold">152 次</span>
                </div>
                <div className="flex items-center justify-between rounded-lg border border-border p-2 transition-colors hover:bg-accent">
                  <span className="text-sm">2. 2022级国贸3班</span>
                  <span className="text-sm font-semibold">138 次</span>
                </div>
                <div className="flex items-center justify-between rounded-lg border border-border p-2 transition-colors hover:bg-accent">
                  <span className="text-sm">3. 2023级视觉1班</span>
                  <span className="text-sm font-semibold">115 次</span>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* 7-Day Trend Chart */}
          <Card className="shadow-sm">
            <CardHeader>
              <CardTitle className="text-base">近 7 天报销与风控趋势</CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={260}>
                <LineChart data={trendData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                  <XAxis dataKey="date" tick={{ fontSize: 12 }} />
                  <YAxis yAxisId="left" />
                  <YAxis yAxisId="right" orientation="right" />
                  <Tooltip contentStyle={{ backgroundColor: "white", border: "1px solid #e5e7eb" }} />
                  <Legend wrapperStyle={{ paddingTop: "10px" }} iconType="line" />
                  <Line
                    yAxisId="left"
                    type="monotone"
                    dataKey="reimbursements"
                    stroke="#2E86AB"
                    name="报销次数"
                    strokeWidth={2}
                    dot={{ fill: "#2E86AB", r: 5 }}
                  />
                  <Line
                    yAxisId="right"
                    type="monotone"
                    dataKey="interceptions"
                    stroke="#FF5722"
                    name="拦截次数"
                    strokeWidth={2}
                    dot={{ fill: "#FF5722", r: 5 }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
