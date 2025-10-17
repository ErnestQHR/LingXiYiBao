"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Switch } from "@/components/ui/switch"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Alert, AlertDescription } from "@/components/ui/alert"

export default function RiskManagement() {
  const [saveSuccess, setSaveSuccess] = useState(false)
  const [timeRange, setTimeRange] = useState("30")
  const [riskLevel, setRiskLevel] = useState("all")
  const [riskType, setRiskType] = useState("all")

  // Risk configuration state
  const [config, setConfig] = useState({
    highAmountThreshold: 1000,
    frequencyDays: 7,
    frequencyCount: 3,
    imageSensitivity: "medium",
    enableClassMonitoring: true,
    enableRemoteMonitoring: true,
  })

  const handleSaveRules = () => {
    localStorage.setItem("risk_config", JSON.stringify(config))
    setSaveSuccess(true)
    setTimeout(() => setSaveSuccess(false), 3000)
  }

  const handleReset = () => {
    setConfig({
      highAmountThreshold: 1000,
      frequencyDays: 7,
      frequencyCount: 3,
      imageSensitivity: "medium",
      enableClassMonitoring: true,
      enableRemoteMonitoring: true,
    })
  }

  // Mock interception records
  const interceptionRecords = [
    {
      id: "R2024101401",
      class: "2023级计算机1班",
      student: "李XX",
      riskType: "票据篡改",
      riskLevel: "high",
      time: "2024-10-14 09:23",
      reason: "AI检测到票据图像存在PS痕迹，置信度87%",
    },
    {
      id: "R2024101402",
      class: "2022级国贸3班",
      student: "王XX",
      riskType: "行为异常",
      riskLevel: "medium",
      time: "2024-10-14 10:15",
      reason: "该学生7天内提交4次报销申请，超过正常频次",
    },
    {
      id: "R2024101403",
      class: "2023级视觉1班",
      student: "张XX",
      riskType: "语义矛盾",
      riskLevel: "medium",
      time: "2024-10-13 16:42",
      reason: "报销金额与票据明细不符，差额52元",
    },
  ]

  const getRiskBadgeColor = (level: string) => {
    switch (level) {
      case "high":
        return "bg-red-100 text-red-800 border-red-200"
      case "medium":
        return "bg-orange-100 text-orange-800 border-orange-200"
      case "low":
        return "bg-yellow-100 text-yellow-800 border-yellow-200"
      default:
        return "bg-gray-100 text-gray-800 border-gray-200"
    }
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8">
        {/* Page Header */}
        <div className="mb-6">
          <h1 className="text-3xl font-bold text-primary">风控管理</h1>
          <p className="mt-2 text-muted-foreground">配置AI风控规则，查看和处理拦截记录</p>
        </div>

        {saveSuccess && (
          <Alert className="mb-6 border-green-500 bg-green-50">
            <AlertDescription className="text-green-800">规则已更新，将实时生效！</AlertDescription>
          </Alert>
        )}

        {/* Filter Bar */}
        <Card className="mb-6 shadow-sm">
          <CardContent className="pt-6">
            <div className="flex flex-wrap items-end gap-4">
              <div className="flex-1 space-y-2">
                <Label>时间范围</Label>
                <Select value={timeRange} onValueChange={setTimeRange}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="7">近7天</SelectItem>
                    <SelectItem value="30">近30天</SelectItem>
                    <SelectItem value="semester">本学期</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="flex-1 space-y-2">
                <Label>风险等级</Label>
                <Select value={riskLevel} onValueChange={setRiskLevel}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">全部</SelectItem>
                    <SelectItem value="high">高风险</SelectItem>
                    <SelectItem value="medium">中风险</SelectItem>
                    <SelectItem value="low">低风险</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="flex-1 space-y-2">
                <Label>风险类型</Label>
                <Select value={riskType} onValueChange={setRiskType}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">全部</SelectItem>
                    <SelectItem value="forgery">票据篡改</SelectItem>
                    <SelectItem value="contradiction">语义矛盾</SelectItem>
                    <SelectItem value="behavior">行为异常</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <Button variant="outline">导出拦截记录</Button>
            </div>
          </CardContent>
        </Card>

        {/* Risk Rule Configuration */}
        <Card className="mb-6 shadow-sm">
          <CardHeader>
            <CardTitle className="text-lg text-primary">AI 风控规则配置</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            {/* High Risk Thresholds */}
            <div className="space-y-4">
              <h3 className="font-semibold">高风险拦截阈值</h3>
              <div className="grid gap-4 md:grid-cols-2">
                <div className="space-y-2">
                  <Label>单次报销超过多少元触发人工复核</Label>
                  <Input
                    type="number"
                    value={config.highAmountThreshold}
                    onChange={(e) => setConfig({ ...config, highAmountThreshold: Number(e.target.value) })}
                  />
                </div>
                <div className="space-y-2">
                  <Label>同一学生多少天内超过多少次报销触发拦截</Label>
                  <div className="flex gap-2">
                    <Input
                      type="number"
                      value={config.frequencyDays}
                      onChange={(e) => setConfig({ ...config, frequencyDays: Number(e.target.value) })}
                      placeholder="天数"
                    />
                    <Input
                      type="number"
                      value={config.frequencyCount}
                      onChange={(e) => setConfig({ ...config, frequencyCount: Number(e.target.value) })}
                      placeholder="次数"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Image Sensitivity */}
            <div className="space-y-2">
              <Label>图像鉴伪灵敏度</Label>
              <Select
                value={config.imageSensitivity}
                onValueChange={(value) => setConfig({ ...config, imageSensitivity: value })}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="high">高</SelectItem>
                  <SelectItem value="medium">中</SelectItem>
                  <SelectItem value="low">低</SelectItem>
                </SelectContent>
              </Select>
              <p className="text-xs text-muted-foreground">
                高灵敏度：减少漏判但可能误判；低灵敏度：减少误判但可能漏判
              </p>
            </div>

            {/* Behavior Monitoring */}
            <div className="space-y-4">
              <h3 className="font-semibold">行为异常判定</h3>
              <div className="flex items-center justify-between">
                <Label>启用班级集中报销监测</Label>
                <Switch
                  checked={config.enableClassMonitoring}
                  onCheckedChange={(checked) => setConfig({ ...config, enableClassMonitoring: checked })}
                />
              </div>
              <div className="flex items-center justify-between">
                <Label>启用异地就诊频次监测</Label>
                <Switch
                  checked={config.enableRemoteMonitoring}
                  onCheckedChange={(checked) => setConfig({ ...config, enableRemoteMonitoring: checked })}
                />
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex justify-center gap-4">
              <Button onClick={handleSaveRules} className="w-40">
                保存规则
              </Button>
              <Button onClick={handleReset} variant="outline" className="w-40 bg-transparent">
                重置默认
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Interception Records List */}
        <Card className="shadow-sm">
          <CardHeader>
            <CardTitle className="text-lg text-primary">拦截记录列表</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-border">
                    <th className="pb-3 text-left text-sm font-semibold">班级</th>
                    <th className="pb-3 text-left text-sm font-semibold">学生姓名</th>
                    <th className="pb-3 text-left text-sm font-semibold">报销单号</th>
                    <th className="pb-3 text-left text-sm font-semibold">风险类型</th>
                    <th className="pb-3 text-left text-sm font-semibold">拦截时间</th>
                    <th className="pb-3 text-left text-sm font-semibold">AI识别依据</th>
                    <th className="pb-3 text-left text-sm font-semibold">操作</th>
                  </tr>
                </thead>
                <tbody>
                  {interceptionRecords.map((record) => (
                    <tr key={record.id} className="border-b border-border">
                      <td className="py-3 text-sm">{record.class}</td>
                      <td className="py-3 text-sm">{record.student}</td>
                      <td className="py-3 text-sm font-mono">{record.id}</td>
                      <td className="py-3">
                        <span
                          className={`inline-flex items-center rounded-full border px-2 py-1 text-xs font-medium ${getRiskBadgeColor(record.riskLevel)}`}
                        >
                          {record.riskType}
                        </span>
                      </td>
                      <td className="py-3 text-sm">{record.time}</td>
                      <td className="py-3 text-sm text-muted-foreground">{record.reason}</td>
                      <td className="py-3">
                        <div className="flex gap-2">
                          <Dialog>
                            <DialogTrigger asChild>
                              <Button variant="ghost" size="sm">
                                查看票据
                              </Button>
                            </DialogTrigger>
                            <DialogContent>
                              <DialogHeader>
                                <DialogTitle>票据详情</DialogTitle>
                                <DialogDescription>报销单号：{record.id}</DialogDescription>
                              </DialogHeader>
                              <div className="space-y-4">
                                <div className="aspect-video rounded-lg bg-muted"></div>
                                <p className="text-sm">{record.reason}</p>
                              </div>
                            </DialogContent>
                          </Dialog>
                          <Button variant="ghost" size="sm" className="text-green-600">
                            标记正常
                          </Button>
                          <Button variant="ghost" size="sm" className="text-primary">
                            人工审核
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
      </div>
    </div>
  )
}
