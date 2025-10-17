"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import {
  BarChart,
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
} from "recharts"

export default function DataReports() {
  const [timeRange, setTimeRange] = useState("semester")
  const [viewType, setViewType] = useState<"count" | "amount">("count")

  // Mock data for overview report
  const monthlyTrendData = [
    { month: "9月", count: 1150, amount: 78.5 },
    { month: "10月", count: 1286, amount: 86.52 },
  ]

  // Mock data for class comparison
  const classComparisonData = [
    { class: "2023级计算机1班", count: 152, amount: 10.2, interceptionRate: 2.6 },
    { class: "2022级国贸3班", count: 138, amount: 9.5, interceptionRate: 3.6 },
    { class: "2023级视觉1班", count: 115, amount: 7.8, interceptionRate: 1.7 },
    { class: "2022级软件2班", count: 98, amount: 6.9, interceptionRate: 4.1 },
    { class: "2023级电商1班", count: 87, amount: 5.8, interceptionRate: 2.3 },
  ]

  const fraudTypeData = [
    { name: "票据篡改", value: 18, color: "#F44336" },
    { name: "语义矛盾", value: 15, color: "#FF9800" },
    { name: "行为异常", value: 9, color: "#FFC107" },
  ]

  const fraudTrendData = [
    { date: "10.1", interceptions: 3, accuracy: 89 },
    { date: "10.5", interceptions: 5, accuracy: 91 },
    { date: "10.10", interceptions: 6, accuracy: 92 },
    { date: "10.15", interceptions: 4, accuracy: 93 },
    { date: "10.20", interceptions: 7, accuracy: 92 },
    { date: "10.25", interceptions: 5, accuracy: 94 },
    { date: "10.30", interceptions: 6, accuracy: 92 },
  ]

  const trendAnalysisData = [
    { date: "10.1", count: 45, amount: 3.2 },
    { date: "10.5", count: 52, amount: 3.8 },
    { date: "10.10", count: 68, amount: 4.5 },
    { date: "10.15", count: 58, amount: 4.1 },
    { date: "10.20", count: 72, amount: 5.2 },
    { date: "10.25", count: 65, amount: 4.8 },
    { date: "10.30", count: 70, amount: 5.0 },
  ]

  const handleViewChange = (type: "count" | "amount") => {
    setViewType(type)
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8">
        {/* Page Header */}
        <div className="mb-6">
          <h1 className="text-3xl font-bold text-primary">数据报表</h1>
          <p className="mt-2 text-muted-foreground">查看和导出各类数据报表</p>
        </div>

        {/* Tabs */}
        <Tabs defaultValue="overview">
          <TabsList className="mb-6">
            <TabsTrigger value="overview">报销概况报表</TabsTrigger>
            <TabsTrigger value="class">班级对比报表</TabsTrigger>
            <TabsTrigger value="fraud">风控效果报表</TabsTrigger>
            <TabsTrigger value="trend">趋势分析报表</TabsTrigger>
          </TabsList>

          {/* Overview Report */}
          <TabsContent value="overview">
            <div className="space-y-6">
              {/* KPI Cards */}
              <div className="grid gap-6 md:grid-cols-3">
                <Card className="shadow-sm">
                  <CardHeader>
                    <CardTitle className="text-sm text-muted-foreground">总次数</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-3xl font-bold">1,286 次</div>
                    <p className="mt-1 text-sm text-green-600">环比 +12.5%</p>
                  </CardContent>
                </Card>
                <Card className="shadow-sm">
                  <CardHeader>
                    <CardTitle className="text-sm text-muted-foreground">总金额</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-3xl font-bold">86.52 万元</div>
                    <p className="mt-1 text-sm text-green-600">环比 +8.3%</p>
                  </CardContent>
                </Card>
                <Card className="shadow-sm">
                  <CardHeader>
                    <CardTitle className="text-sm text-muted-foreground">平均单次金额</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-3xl font-bold">672.8 元</div>
                    <p className="mt-1 text-sm text-muted-foreground">较上月持平</p>
                  </CardContent>
                </Card>
              </div>

              {/* Monthly Trend Chart */}
              <Card className="shadow-sm">
                <CardHeader>
                  <CardTitle>月度报销趋势</CardTitle>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={300}>
                    <BarChart data={monthlyTrendData}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                      <XAxis dataKey="month" />
                      <YAxis yAxisId="left" />
                      <YAxis yAxisId="right" orientation="right" />
                      <Tooltip />
                      <Legend />
                      <Bar yAxisId="left" dataKey="count" fill="#2E86AB" name="报销次数" />
                      <Bar yAxisId="right" dataKey="amount" fill="#A23B72" name="报销金额(万元)" />
                    </BarChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Class Comparison Report */}
          <TabsContent value="class">
            <Card className="shadow-sm">
              <CardHeader>
                <CardTitle>班级报销次数对比</CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={400}>
                  <BarChart data={classComparisonData} layout="vertical">
                    <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                    <XAxis type="number" />
                    <YAxis dataKey="class" type="category" width={150} tick={{ fontSize: 12 }} />
                    <Tooltip />
                    <Bar dataKey="count" fill="#2E86AB" name="报销次数" />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Fraud Effectiveness Report */}
          <TabsContent value="fraud">
            <div className="grid gap-6 md:grid-cols-2">
              {/* Pie Chart */}
              <Card className="shadow-sm">
                <CardHeader>
                  <CardTitle>风险类型占比</CardTitle>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={300}>
                    <PieChart>
                      <Pie
                        data={fraudTypeData}
                        cx="50%"
                        cy="50%"
                        labelLine={false}
                        label={(entry) => `${entry.name}: ${entry.value}`}
                        outerRadius={80}
                        fill="#8884d8"
                        dataKey="value"
                        stroke="#ffffff"
                        strokeWidth={2}
                      >
                        {fraudTypeData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.color} />
                        ))}
                      </Pie>
                      <Tooltip />
                    </PieChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>

              {/* Line Chart */}
              <Card className="shadow-sm">
                <CardHeader>
                  <CardTitle>近30天拦截趋势</CardTitle>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={300}>
                    <LineChart data={fraudTrendData}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                      <XAxis dataKey="date" />
                      <YAxis yAxisId="left" />
                      <YAxis yAxisId="right" orientation="right" />
                      <Tooltip />
                      <Legend />
                      <Line
                        yAxisId="left"
                        type="monotone"
                        dataKey="interceptions"
                        stroke="#FF5722"
                        name="拦截次数"
                        strokeWidth={2}
                        dot={{ fill: "#FF5722", r: 4 }}
                      />
                      <Line
                        yAxisId="right"
                        type="monotone"
                        dataKey="accuracy"
                        stroke="#4CAF50"
                        name="识别准确率(%)"
                        strokeWidth={2}
                        dot={{ fill: "#4CAF50", r: 4 }}
                      />
                    </LineChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Trend Analysis Report */}
          <TabsContent value="trend">
            <Card className="shadow-sm">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle>趋势分析</CardTitle>
                  <div className="flex gap-2">
                    <Button
                      variant={viewType === "count" ? "default" : "outline"}
                      size="sm"
                      onClick={() => handleViewChange("count")}
                      className={viewType === "count" ? "bg-[#2E86AB] text-white hover:bg-[#2E86AB]/90" : ""}
                    >
                      报销次数
                    </Button>
                    <Button
                      variant={viewType === "amount" ? "default" : "outline"}
                      size="sm"
                      onClick={() => handleViewChange("amount")}
                      className={viewType === "amount" ? "bg-[#2E86AB] text-white hover:bg-[#2E86AB]/90" : ""}
                    >
                      报销金额
                    </Button>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="mb-4 flex gap-4">
                  <Select defaultValue="all">
                    <SelectTrigger className="w-40">
                      <SelectValue placeholder="选择年级" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">全部年级</SelectItem>
                      <SelectItem value="2021">2021级</SelectItem>
                      <SelectItem value="2022">2022级</SelectItem>
                      <SelectItem value="2023">2023级</SelectItem>
                      <SelectItem value="2024">2024级</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <ResponsiveContainer width="100%" height={400}>
                  <LineChart data={trendAnalysisData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                    <XAxis dataKey="date" />
                    <YAxis />
                    <Tooltip
                      formatter={(value: any) => {
                        if (viewType === "amount") return [`${value}万元`, "报销金额"]
                        return [`${value}次`, "报销次数"]
                      }}
                    />
                    <Legend />
                    <Line
                      type="monotone"
                      dataKey={viewType}
                      stroke={viewType === "count" ? "#2E86AB" : "#A23B72"}
                      name={viewType === "count" ? "报销次数" : "报销金额(万元)"}
                      strokeWidth={2}
                      dot={{ fill: viewType === "count" ? "#2E86AB" : "#A23B72", r: 5 }}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>

        {/* Export Actions */}
        <Card className="mt-6 shadow-sm">
          <CardContent className="flex items-center justify-between py-4">
            <div className="flex gap-4">
              <Select value={timeRange} onValueChange={setTimeRange}>
                <SelectTrigger className="w-40">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="semester">本学期</SelectItem>
                  <SelectItem value="year">本学年</SelectItem>
                  <SelectItem value="custom">自定义</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="flex gap-4">
              <Button variant="outline">生成打印版</Button>
              <Button>导出报表</Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
