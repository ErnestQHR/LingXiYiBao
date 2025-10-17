"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"

export default function ReimbursementReview() {
  const [activeTab, setActiveTab] = useState("pending")
  const [rejectReason, setRejectReason] = useState("")
  const [selectedRecord, setSelectedRecord] = useState<string | null>(null)

  // Mock pending review records
  const pendingRecords = [
    {
      id: "R2024101401",
      class: "2023级计算机1班",
      student: "李明",
      hospital: "安徽省立医院",
      date: "2024-10-10",
      amount: 450,
      aiResult: "建议通过",
      aiReason: "符合本校门诊报销比例90%，无风险标记",
    },
    {
      id: "R2024101402",
      class: "2022级国贸3班",
      student: "王芳",
      hospital: "合肥市第一人民医院",
      date: "2024-10-11",
      amount: 1200,
      aiResult: "建议复核",
      aiReason: "异地就诊，需确认材料完整性",
    },
    {
      id: "R2024101403",
      class: "2023级视觉1班",
      student: "张伟",
      hospital: "校医院",
      date: "2024-10-12",
      amount: 85,
      aiResult: "建议通过",
      aiReason: "符合本校门诊报销比例90%，无风险标记",
    },
  ]

  const getAIResultColor = (result: string) => {
    switch (result) {
      case "建议通过":
        return "text-green-600"
      case "建议复核":
        return "text-orange-600"
      case "建议拒绝":
        return "text-red-600"
      default:
        return "text-muted-foreground"
    }
  }

  const handleApprove = (id: string) => {
    console.log("[v0] Approving record:", id)
    // In real app, would update backend and refresh list
  }

  const handleReject = (id: string) => {
    console.log("[v0] Rejecting record:", id, "Reason:", rejectReason)
    setRejectReason("")
    setSelectedRecord(null)
    // In real app, would update backend and refresh list
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8">
        {/* Page Header */}
        <div className="mb-6">
          <h1 className="text-3xl font-bold text-primary">报销审核</h1>
          <p className="mt-2 text-muted-foreground">审核学生提交的医保报销申请</p>
        </div>

        {/* Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab}>
          <TabsList className="mb-6">
            <TabsTrigger value="pending">
              待审核 <span className="ml-2 rounded-full bg-orange-100 px-2 py-0.5 text-xs text-orange-800">12</span>
            </TabsTrigger>
            <TabsTrigger value="approved">已通过</TabsTrigger>
            <TabsTrigger value="rejected">已拒绝</TabsTrigger>
          </TabsList>

          <TabsContent value="pending">
            <Card className="shadow-sm">
              <CardHeader>
                <CardTitle className="text-lg">待审核列表</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b border-border">
                        <th className="pb-3 text-left text-sm font-semibold">报销单号</th>
                        <th className="pb-3 text-left text-sm font-semibold">班级/学生</th>
                        <th className="pb-3 text-left text-sm font-semibold">医院名称</th>
                        <th className="pb-3 text-left text-sm font-semibold">就诊日期</th>
                        <th className="pb-3 text-left text-sm font-semibold">报销金额</th>
                        <th className="pb-3 text-left text-sm font-semibold">AI初审结果</th>
                        <th className="pb-3 text-left text-sm font-semibold">操作</th>
                      </tr>
                    </thead>
                    <tbody>
                      {pendingRecords.map((record) => (
                        <tr key={record.id} className="border-b border-border">
                          <td className="py-3 text-sm font-mono">{record.id}</td>
                          <td className="py-3 text-sm">
                            <div>{record.class}</div>
                            <div className="text-muted-foreground">{record.student}</div>
                          </td>
                          <td className="py-3 text-sm">{record.hospital}</td>
                          <td className="py-3 text-sm">{record.date}</td>
                          <td className="py-3 text-sm font-semibold">¥{record.amount}</td>
                          <td className="py-3">
                            <div className={`text-sm font-medium ${getAIResultColor(record.aiResult)}`}>
                              {record.aiResult}
                            </div>
                            <div className="text-xs text-muted-foreground">{record.aiReason}</div>
                          </td>
                          <td className="py-3">
                            <div className="flex gap-2">
                              <Dialog>
                                <DialogTrigger asChild>
                                  <Button variant="ghost" size="sm">
                                    查看详情
                                  </Button>
                                </DialogTrigger>
                                <DialogContent className="max-w-2xl">
                                  <DialogHeader>
                                    <DialogTitle>报销详情</DialogTitle>
                                    <DialogDescription>报销单号：{record.id}</DialogDescription>
                                  </DialogHeader>
                                  <div className="space-y-4">
                                    {/* Receipt Preview */}
                                    <div>
                                      <Label>票据预览</Label>
                                      <div className="mt-2 aspect-video rounded-lg bg-muted"></div>
                                    </div>

                                    {/* Structured Info */}
                                    <div className="grid gap-4 md:grid-cols-2">
                                      <div>
                                        <Label>医院名称</Label>
                                        <p className="mt-1 text-sm">{record.hospital}</p>
                                      </div>
                                      <div>
                                        <Label>就诊日期</Label>
                                        <p className="mt-1 text-sm">{record.date}</p>
                                      </div>
                                      <div>
                                        <Label>报销金额</Label>
                                        <p className="mt-1 text-sm font-semibold">¥{record.amount}</p>
                                      </div>
                                      <div>
                                        <Label>班级/学生</Label>
                                        <p className="mt-1 text-sm">
                                          {record.class} / {record.student}
                                        </p>
                                      </div>
                                    </div>

                                    {/* AI Report */}
                                    <div>
                                      <Label>AI初审报告</Label>
                                      <div className="mt-2 rounded-lg border border-border bg-muted p-3">
                                        <p className="text-sm">{record.aiReason}</p>
                                      </div>
                                    </div>
                                  </div>
                                  <DialogFooter>
                                    <Button variant="outline">退回补充材料</Button>
                                    <Button variant="destructive" onClick={() => setSelectedRecord(record.id)}>
                                      拒绝
                                    </Button>
                                    <Button onClick={() => handleApprove(record.id)}>通过</Button>
                                  </DialogFooter>
                                </DialogContent>
                              </Dialog>
                              <Button
                                size="sm"
                                className="bg-green-600 hover:bg-green-700"
                                onClick={() => handleApprove(record.id)}
                              >
                                快速通过
                              </Button>
                              <Dialog open={selectedRecord === record.id} onOpenChange={() => setSelectedRecord(null)}>
                                <DialogTrigger asChild>
                                  <Button size="sm" variant="destructive" onClick={() => setSelectedRecord(record.id)}>
                                    拒绝
                                  </Button>
                                </DialogTrigger>
                                <DialogContent>
                                  <DialogHeader>
                                    <DialogTitle>拒绝报销申请</DialogTitle>
                                    <DialogDescription>请输入拒绝原因</DialogDescription>
                                  </DialogHeader>
                                  <div className="space-y-4">
                                    <Textarea
                                      value={rejectReason}
                                      onChange={(e) => setRejectReason(e.target.value)}
                                      placeholder="请详细说明拒绝原因..."
                                      rows={4}
                                    />
                                  </div>
                                  <DialogFooter>
                                    <Button variant="outline" onClick={() => setSelectedRecord(null)}>
                                      取消
                                    </Button>
                                    <Button variant="destructive" onClick={() => handleReject(record.id)}>
                                      确认拒绝
                                    </Button>
                                  </DialogFooter>
                                </DialogContent>
                              </Dialog>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="approved">
            <Card className="shadow-sm">
              <CardContent className="py-12 text-center text-muted-foreground">
                已通过的报销记录将显示在这里
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="rejected">
            <Card className="shadow-sm">
              <CardContent className="py-12 text-center text-muted-foreground">
                已拒绝的报销记录将显示在这里
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
