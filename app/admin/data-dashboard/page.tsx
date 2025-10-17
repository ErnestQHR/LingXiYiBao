"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import {
  Bar,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  ComposedChart,
} from "recharts"

// Mock data generation
const generateMockData = () => {
  const grades = ["2021级", "2022级", "2023级", "2024级"]
  const majors = ["计算机", "国贸", "视觉传达", "机械工程", "英语"]
  const classes: any[] = []

  grades.forEach((grade) => {
    majors.forEach((major, idx) => {
      const classNum = idx + 1
      const className = `${grade}${major}${classNum}班`
      const reimbursementCount = Math.floor(Math.random() * 100) + 50
      const avgAmount = Math.floor(Math.random() * 500) + 300
      const totalAmount = reimbursementCount * avgAmount
      const fraudCount = Math.floor(reimbursementCount * 0.03)

      classes.push({
        className,
        grade,
        major,
        reimbursementCount,
        avgAmount,
        totalAmount,
        fraudCount,
      })
    })
  })

  return classes
}

const generateTrendData = () => {
  const data = []
  const today = new Date()

  for (let i = 29; i >= 0; i--) {
    const date = new Date(today)
    date.setDate(date.getDate() - i)
    const dateStr = `${date.getMonth() + 1}/${date.getDate()}`

    // Simulate higher activity after holidays and at month start
    let baseCount = 30
    if (i >= 22 && i <= 25) baseCount = 55 // National Day aftermath
    if (i >= 27) baseCount = 45 // Month start
    if (date.getDay() === 0 || date.getDay() === 6) baseCount = 20 // Weekends

    const reimbursementCount = baseCount + Math.floor(Math.random() * 15)

    // Link fraud count to reimbursement peaks (higher reimbursements = higher fraud risk)
    const fraudCount = Math.max(1, Math.floor(reimbursementCount * 0.035) + Math.floor(Math.random() * 2))

    data.push({
      date: dateStr,
      reimbursementCount,
      fraudCount,
    })
  }

  return data
}

const generateFraudRecords = () => {
  const records = [
    {
      id: "LX2024100089",
      className: "2023级计算机1班",
      studentName: "李XX",
      amount: 1860,
      riskLevel: "high",
      riskType: "票据模糊",
      reason: "票据扫描件存在像素篡改痕迹，AI图像鉴伪评分32分（低于60分高风险阈值）",
      status: "pending",
    },
    {
      id: "LX2024100124",
      className: "2022级国贸3班",
      studentName: "王XX",
      amount: 1980,
      riskLevel: "medium",
      riskType: "金额与明细矛盾",
      reason: "总金额1980元，但明细合计1800元，差额180元",
      status: "pending",
    },
    {
      id: "LX2024100156",
      className: "2023级计算机1班",
      studentName: "张XX",
      amount: 2150,
      riskLevel: "high",
      riskType: "同一医院单日多次报销",
      reason: "同一学生10月8日在XX医院提交3次门诊报销，超出正常就诊频率",
      status: "pending",
    },
    {
      id: "LX2024100178",
      className: "2024级视觉传达2班",
      studentName: "刘XX",
      amount: 850,
      riskLevel: "medium",
      riskType: "异常行为",
      reason: "该学生7天内提交4次报销，频率异常",
      status: "pending",
    },
    {
      id: "LX2024100203",
      className: "2022级机械工程4班",
      studentName: "陈XX",
      amount: 1980,
      riskLevel: "medium",
      riskType: "集中相似金额",
      reason: "班级集中在10.10提交相似金额报销（均1980元），疑似集体作假",
      status: "pending",
    },
    {
      id: "LX2024100245",
      className: "2023级英语5班",
      studentName: "赵XX",
      amount: 1650,
      riskLevel: "high",
      riskType: "票据篡改",
      reason: "票据日期存在PS痕迹，AI图像评分45分",
      status: "pending",
    },
    {
      id: "LX2024100267",
      className: "2021级计算机2班",
      studentName: "孙XX",
      amount: 2300,
      riskLevel: "medium",
      riskType: "异常行为",
      reason: "该学生连续3天在不同医院提交报销，行为异常",
      status: "pending",
    },
    {
      id: "LX2024100289",
      className: "2023级国贸1班",
      studentName: "周XX",
      amount: 1750,
      riskLevel: "high",
      riskType: "语义矛盾",
      reason: "诊断为感冒但药品清单包含骨科用药，语义矛盾",
      status: "pending",
    },
    {
      id: "LX2024100312",
      className: "2022级视觉传达3班",
      studentName: "吴XX",
      amount: 920,
      riskLevel: "medium",
      riskType: "异常行为",
      reason: "该学生在非就诊时间（凌晨2点）提交报销申请",
      status: "pending",
    },
    {
      id: "LX2024100334",
      className: "2024级机械工程1班",
      studentName: "郑XX",
      amount: 1880,
      riskLevel: "high",
      riskType: "票据模糊",
      reason: "票据图片分辨率异常低，AI评分38分，疑似翻拍",
      status: "pending",
    },
  ]

  return records
}

export default function DataDashboard() {
  const router = useRouter()
  const [campus, setCampus] = useState("")
  const [timeRange, setTimeRange] = useState("30")
  const [selectedClass, setSelectedClass] = useState<string | null>(null)
  const [selectedStatus, setSelectedStatus] = useState<string | null>(null)
  const [detailDialogOpen, setDetailDialogOpen] = useState(false)
  const [selectedRecord, setSelectedRecord] = useState<any>(null)

  const classData = generateMockData()
  const trendData = generateTrendData()
  const [fraudRecords, setFraudRecords] = useState(generateFraudRecords())

  // Calculate statistics
  const totalReimbursements = classData.reduce((sum, c) => sum + c.reimbursementCount, 0)
  const totalAmount = classData.reduce((sum, c) => sum + c.totalAmount, 0)
  const totalFraud = classData.reduce((sum, c) => sum + c.fraudCount, 0)
  const fraudRate = ((totalFraud / totalReimbursements) * 100).toFixed(2)
  const avgAmount = (totalAmount / totalReimbursements).toFixed(2)

  const statusData = [
    { name: "已完成", value: Math.floor(totalReimbursements * 0.72), color: "#10b981" },
    { name: "进行中", value: Math.floor(totalReimbursements * 0.18), color: "#2E86AB" },
    { name: "已拒绝", value: Math.floor(totalReimbursements * 0.07), color: "#ef4444" },
    { name: "风控拦截", value: totalFraud, color: "#f97316" },
  ]

  useEffect(() => {
    const userRole = localStorage.getItem("userRole")
    const userCampus = localStorage.getItem("userCampus")

    if (userRole !== "admin") {
      router.push("/login")
      return
    }

    if (userCampus) {
      setCampus(userCampus)
    }
  }, [router])

  const handleMarkNormal = (recordId: string) => {
    setFraudRecords((prev) =>
      prev.map((record) => (record.id === recordId ? { ...record, status: "cleared" } : record)),
    )
  }

  const handleViewDetails = (record: any) => {
    setSelectedRecord(record)
    setDetailDialogOpen(true)
  }

  const filteredFraudRecords = fraudRecords.filter((record) => {
    if (selectedClass && !record.className.includes(selectedClass)) return false
    if (selectedStatus === "intercepted" && record.status !== "pending") return false
    return true
  })

  if (!campus) {
    return null
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-6">
        {/* Top Overview Bar */}
        <div className="mb-6 rounded-lg bg-card p-6 shadow-sm">
          <div className="mb-4 flex items-center justify-between">
            <h1 className="text-xl font-bold text-primary">
              {campus} 医保报销数据总览 - 近 {timeRange} 天
            </h1>
            <Select value={timeRange} onValueChange={setTimeRange}>
              <SelectTrigger className="w-32">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="7">近7天</SelectItem>
                <SelectItem value="30">近30天</SelectItem>
                <SelectItem value="90">本学期</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {/* Total Reimbursements */}
            <Card>
              <CardContent className="pt-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">总报销次数</p>
                    <p className="mt-2 text-3xl font-bold">{totalReimbursements}</p>
                    <p className="mt-1 text-sm text-green-600">↑ 12.5% 同比增长</p>
                  </div>
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10">
                    <svg className="h-6 w-6 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                      />
                    </svg>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Total Amount */}
            <Card>
              <CardContent className="pt-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">总报销金额</p>
                    <p className="mt-2 text-3xl font-bold">{(totalAmount / 10000).toFixed(2)}万元</p>
                    <p className="mt-1 text-sm text-muted-foreground">平均单次 {avgAmount}元</p>
                  </div>
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-accent/10">
                    <svg className="h-6 w-6 text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                      />
                    </svg>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Fraud Interceptions */}
            <Card>
              <CardContent className="pt-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">风控拦截次数</p>
                    <p className="mt-2 text-3xl font-bold text-destructive">{totalFraud}</p>
                    <p className="mt-1 text-sm text-muted-foreground">拦截率 {fraudRate}%</p>
                  </div>
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-destructive/10">
                    <svg className="h-6 w-6 text-destructive" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
                      />
                    </svg>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Main Content Grid */}
        <div className="grid gap-6 lg:grid-cols-[1fr_400px]">
          {/* Left Column - Charts */}
          <div className="space-y-6">
            {/* Class Distribution Chart */}
            <Card>
              <CardHeader>
                <CardTitle>各班级报销分布（近30天）</CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={400}>
                  <ComposedChart data={classData.slice(0, 10)}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                    <XAxis dataKey="className" angle={-45} textAnchor="end" height={120} tick={{ fontSize: 12 }} />
                    <YAxis yAxisId="left" label={{ value: "次数", angle: -90, position: "insideLeft" }} />
                    <YAxis
                      yAxisId="right"
                      orientation="right"
                      label={{ value: "金额（元）", angle: 90, position: "insideRight" }}
                    />
                    <Tooltip />
                    <Legend wrapperStyle={{ paddingTop: "10px" }} />
                    <Bar yAxisId="left" dataKey="reimbursementCount" fill="#2E86AB" name="报销次数" />
                    <Line
                      yAxisId="right"
                      type="monotone"
                      dataKey="avgAmount"
                      stroke="#A23B72"
                      name="平均金额"
                      strokeWidth={2}
                      dot={{ fill: "#A23B72", r: 4 }}
                    />
                  </ComposedChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            {/* Trend Chart */}
            <Card>
              <CardHeader>
                <CardTitle>近30天报销趋势（按日）</CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={320}>
                  <LineChart data={trendData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                    <XAxis
                      dataKey="date"
                      interval={2}
                      angle={-45}
                      textAnchor="end"
                      height={60}
                      tick={{ fontSize: 12 }}
                    />
                    <YAxis yAxisId="left" />
                    <YAxis yAxisId="right" orientation="right" />
                    <Tooltip
                      contentStyle={{ backgroundColor: "white", border: "1px solid #e5e7eb" }}
                      formatter={(value: any, name: string) => {
                        if (name === "单日报销次数") return [value, name]
                        if (name === "单日拦截次数") return [value, name]
                        return [value, name]
                      }}
                    />
                    <Legend wrapperStyle={{ paddingTop: "10px" }} />
                    <Line
                      yAxisId="left"
                      type="monotone"
                      dataKey="reimbursementCount"
                      stroke="#2E86AB"
                      name="单日报销次数"
                      strokeWidth={2}
                      dot={{ fill: "#2E86AB", r: 3 }}
                    />
                    <Line
                      yAxisId="right"
                      type="monotone"
                      dataKey="fraudCount"
                      stroke="#FF5722"
                      name="单日拦截次数"
                      strokeWidth={2}
                      dot={{ fill: "#FF5722", r: 3, symbol: "diamond" }}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </div>

          {/* Right Column - Status Pie & Fraud List */}
          <div className="space-y-6">
            {/* Status Pie Chart */}
            <Card>
              <CardHeader>
                <CardTitle>报销状态占比</CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <PieChart>
                    <Pie
                      data={statusData}
                      cx="50%"
                      cy="50%"
                      innerRadius={60}
                      outerRadius={100}
                      paddingAngle={5}
                      dataKey="value"
                      label={(entry) => `${entry.name} ${((entry.value / totalReimbursements) * 100).toFixed(1)}%`}
                      stroke="#ffffff"
                      strokeWidth={2}
                    >
                      {statusData.map((entry, index) => (
                        <Cell
                          key={`cell-${index}`}
                          fill={entry.color}
                          onClick={() => setSelectedStatus(entry.name === "风控拦截" ? "intercepted" : null)}
                          style={{ cursor: "pointer" }}
                        />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            {/* AI Fraud Detection List */}
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="flex items-center gap-2">
                    AI可疑报销识别
                    <Badge variant="outline" className="border-orange-500 text-orange-500">
                      AI识别
                    </Badge>
                  </CardTitle>
                  <Button variant="outline" size="sm">
                    刷新识别
                  </Button>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {filteredFraudRecords
                    .filter((r) => r.status === "pending")
                    .slice(0, 5)
                    .map((record) => (
                      <div key={record.id} className="rounded-lg border border-border p-3">
                        <div className="mb-2 flex items-start justify-between">
                          <div>
                            <p className="text-sm font-medium">{record.className}</p>
                            <p className="text-xs text-muted-foreground">
                              {record.studentName} · {record.id}
                            </p>
                          </div>
                          <Badge variant={record.riskLevel === "high" ? "destructive" : "secondary"}>
                            {record.riskType}
                          </Badge>
                        </div>
                        <p className="mb-2 text-lg font-bold text-destructive">{record.amount}元</p>
                        <p className="mb-3 text-xs text-muted-foreground">{record.reason}</p>
                        <div className="flex gap-2">
                          <Button
                            variant="link"
                            size="sm"
                            className="h-auto p-0 text-xs"
                            onClick={() => handleViewDetails(record)}
                          >
                            查看详情
                          </Button>
                          <Button
                            variant="link"
                            size="sm"
                            className="h-auto p-0 text-xs text-green-600"
                            onClick={() => handleMarkNormal(record.id)}
                          >
                            标记为正常
                          </Button>
                        </div>
                      </div>
                    ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>

      {/* Detail Dialog */}
      <Dialog open={detailDialogOpen} onOpenChange={setDetailDialogOpen}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>可疑报销详情</DialogTitle>
            <DialogDescription>报销单号: {selectedRecord?.id}</DialogDescription>
          </DialogHeader>
          {selectedRecord && (
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-sm text-muted-foreground">学生信息</p>
                  <p className="font-medium">
                    {selectedRecord.className} - {selectedRecord.studentName}
                  </p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">报销金额</p>
                  <p className="font-medium text-destructive">{selectedRecord.amount}元</p>
                </div>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">风险类型</p>
                <Badge variant={selectedRecord.riskLevel === "high" ? "destructive" : "secondary"}>
                  {selectedRecord.riskType}
                </Badge>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">AI识别依据</p>
                <p className="text-sm">{selectedRecord.reason}</p>
              </div>
              <div className="rounded-lg bg-muted p-4">
                <p className="mb-2 text-sm font-medium">票据预览</p>
                <div className="flex h-48 items-center justify-center rounded bg-background">
                  <p className="text-sm text-muted-foreground">[票据图片占位]</p>
                </div>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  )
}
