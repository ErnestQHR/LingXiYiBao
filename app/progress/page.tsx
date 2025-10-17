"use client"

import { useState } from "react"
import Link from "next/link"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"

const mockReimbursements = [
  {
    id: "RB20240315001",
    currentStage: 5,
    status: "completed",
    statusText: "已完成",
    riskType: "normal",
    riskLabel: "正常",
    stages: [
      {
        id: 1,
        name: "提交申请",
        description: "您的报销申请已成功提交",
        status: "completed",
        timestamp: "2024-03-15 10:30:00",
      },
      {
        id: 2,
        name: "材料审核",
        description: "票据信息已通过AI审核",
        status: "completed",
        timestamp: "2024-03-15 10:31:00",
      },
      {
        id: 3,
        name: "金额核算",
        description: "报销金额核算完成",
        status: "completed",
        timestamp: "2024-03-15 11:00:00",
      },
      {
        id: 4,
        name: "财务审批",
        description: "财务部门已审批通过",
        status: "completed",
        timestamp: "2024-03-16 09:30:00",
      },
      {
        id: 5,
        name: "打款完成",
        description: "报销款项已打入您的银行账户",
        status: "completed",
        timestamp: "2024-03-17 14:20:00",
      },
    ],
    auditLog: [
      { step: "AI识别", time: "28秒", result: "通过", detail: "票据信息识别准确率98%" },
      { step: "规则匹配", time: "2秒", result: "通过", detail: "符合校园医保政策" },
      { step: "人工审核", time: "1小时", result: "通过", detail: "审核员：李明" },
    ],
    estimatedCompletion: "已于2024-03-17完成",
    amount: "¥850.00",
    applicant: "张三",
  },
  {
    id: "RB20240316002",
    currentStage: 3,
    status: "in-progress",
    statusText: "进行中",
    riskType: "normal",
    riskLabel: "正常",
    stages: [
      {
        id: 1,
        name: "提交申请",
        description: "您的报销申请已成功提交",
        status: "completed",
        timestamp: "2024-03-16 14:20:00",
      },
      {
        id: 2,
        name: "材料审核",
        description: "票据信息已通过AI审核",
        status: "completed",
        timestamp: "2024-03-16 14:21:00",
      },
      {
        id: 3,
        name: "金额核算",
        description: "正在核算报销金额",
        status: "in-progress",
        timestamp: "2024-03-16 15:00:00",
      },
      {
        id: 4,
        name: "财务审批",
        description: "等待财务部门审批",
        status: "pending",
        timestamp: null,
      },
      {
        id: 5,
        name: "打款完成",
        description: "报销款项将打入您的银行账户",
        status: "pending",
        timestamp: null,
      },
    ],
    auditLog: [
      { step: "AI识别", time: "32秒", result: "通过", detail: "票据信息识别准确率96%" },
      { step: "规则匹配", time: "3秒", result: "通过", detail: "符合校园医保政策" },
      { step: "金额核算", time: "进行中", result: "处理中", detail: "财务系统自动核算" },
    ],
    estimatedCompletion: "预计2024-03-19完成",
    amount: "¥1,250.00",
    applicant: "张三",
  },
  {
    id: "RB20240314003",
    currentStage: 4,
    status: "approved",
    statusText: "已审批",
    riskType: "normal",
    riskLabel: "正常",
    stages: [
      {
        id: 1,
        name: "提交申请",
        description: "您的报销申请已成功提交",
        status: "completed",
        timestamp: "2024-03-14 09:15:00",
      },
      {
        id: 2,
        name: "材料审核",
        description: "票据信息已通过AI审核",
        status: "completed",
        timestamp: "2024-03-14 09:16:00",
      },
      {
        id: 3,
        name: "金额核算",
        description: "报销金额核算完成",
        status: "completed",
        timestamp: "2024-03-14 10:00:00",
      },
      {
        id: 4,
        name: "财务审批",
        description: "财务部门已审批通过",
        status: "completed",
        timestamp: "2024-03-15 16:30:00",
      },
      {
        id: 5,
        name: "打款完成",
        description: "等待打款处理",
        status: "in-progress",
        timestamp: "2024-03-16 10:00:00",
      },
    ],
    auditLog: [
      { step: "AI识别", time: "25秒", result: "通过", detail: "票据信息识别准确率99%" },
      { step: "规则匹配", time: "2秒", result: "通过", detail: "符合校园医保政策" },
      { step: "人工审核", time: "45分钟", result: "通过", detail: "审核员：王芳" },
      { step: "财务审批", time: "1天", result: "通过", detail: "审批人：财务处" },
    ],
    estimatedCompletion: "预计2024-03-18完成",
    amount: "¥620.00",
    applicant: "张三",
  },
  {
    id: "RB20240313004",
    currentStage: 2,
    status: "rejected",
    statusText: "已拒绝",
    riskType: "high",
    riskLabel: "票据模糊",
    stages: [
      {
        id: 1,
        name: "提交申请",
        description: "您的报销申请已成功提交",
        status: "completed",
        timestamp: "2024-03-13 11:20:00",
      },
      {
        id: 2,
        name: "材料审核",
        description: "票据信息不符合要求，请重新提交",
        status: "rejected",
        timestamp: "2024-03-13 11:25:00",
      },
      {
        id: 3,
        name: "金额核算",
        description: "等待材料审核通过",
        status: "pending",
        timestamp: null,
      },
      {
        id: 4,
        name: "财务审批",
        description: "等待前序流程完成",
        status: "pending",
        timestamp: null,
      },
      {
        id: 5,
        name: "打款完成",
        description: "等待前序流程完成",
        status: "pending",
        timestamp: null,
      },
    ],
    auditLog: [
      { step: "AI识别", time: "45秒", result: "失败", detail: "票据图片模糊，识别准确率仅62%" },
      { step: "AI鉴伪", time: "5秒", result: "未通过", detail: "图片质量不符合要求" },
    ],
    estimatedCompletion: "已拒绝，请重新提交",
    amount: "¥0.00",
    applicant: "张三",
    rejectionReason: "上传的票据图片不清晰，无法识别关键信息。请重新拍摄清晰的票据照片后再次提交。",
  },
]

export default function ProgressPage() {
  const [reimbursementId, setReimbursementId] = useState("")
  const [currentData, setCurrentData] = useState<(typeof mockReimbursements)[0] | null>(null)
  const [riskFilter, setRiskFilter] = useState("all")

  const handleSearch = () => {
    if (reimbursementId.trim()) {
      const found = mockReimbursements.find((r) => r.id === reimbursementId.trim())
      if (found) {
        setCurrentData(found)
      } else {
        setCurrentData(null)
        alert("未找到该报销单号，请检查后重试")
      }
    }
  }

  const filteredReimbursements = mockReimbursements.filter((r) => {
    if (riskFilter === "all") return true
    if (riskFilter === "normal") return r.riskType === "normal"
    if (riskFilter === "high") return r.riskType === "high"
    if (riskFilter === "medium") return r.riskType === "medium"
    return true
  })

  const getStatusBadge = (status: string, statusText: string) => {
    switch (status) {
      case "completed":
        return (
          <Badge className="bg-green-500 hover:bg-green-600">
            <svg className="mr-1 h-3 w-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
            {statusText}
          </Badge>
        )
      case "in-progress":
        return (
          <Badge className="bg-blue-500 hover:bg-blue-600">
            <div className="mr-1 h-2 w-2 animate-pulse rounded-full bg-white" />
            {statusText}
          </Badge>
        )
      case "approved":
        return (
          <Badge className="bg-primary hover:bg-primary/90">
            <svg className="mr-1 h-3 w-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            </svg>
            {statusText}
          </Badge>
        )
      case "rejected":
        return (
          <Badge variant="destructive">
            <svg className="mr-1 h-3 w-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
            {statusText}
          </Badge>
        )
      default:
        return <Badge variant="secondary">{statusText}</Badge>
    }
  }

  const getRiskBadge = (riskType: string, riskLabel: string) => {
    if (riskType === "normal") return null

    const colorClass = riskType === "high" ? "bg-red-500" : "bg-orange-500"

    return (
      <Badge className={`${colorClass} hover:${colorClass}/90`}>
        <svg className="mr-1 h-3 w-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"
          />
        </svg>
        {riskLabel}
      </Badge>
    )
  }

  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      <main className="container mx-auto px-4 py-8 md:py-12">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-foreground md:text-4xl">进度查询</h1>
          <p className="mt-2 text-muted-foreground">实时追踪您的报销申请进度</p>
        </div>

        <Card className="mb-8">
          <CardHeader>
            <CardTitle>查询报销进度</CardTitle>
            <CardDescription>请输入报销单号查询进度</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex flex-col gap-4">
              <div className="flex flex-col gap-4 sm:flex-row">
                <div className="flex-1">
                  <Label htmlFor="reimbursement-id" className="sr-only">
                    报销单号
                  </Label>
                  <Input
                    id="reimbursement-id"
                    placeholder="请输入报销单号，例如：RB20240315001"
                    value={reimbursementId}
                    onChange={(e) => setReimbursementId(e.target.value)}
                    onKeyDown={(e) => e.key === "Enter" && handleSearch()}
                  />
                </div>
                <Select value={riskFilter} onValueChange={setRiskFilter}>
                  <SelectTrigger className="w-full sm:w-[180px]">
                    <SelectValue placeholder="风险状态" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">全部状态</SelectItem>
                    <SelectItem value="normal">正常</SelectItem>
                    <SelectItem value="high">高风险</SelectItem>
                    <SelectItem value="medium">中风险</SelectItem>
                  </SelectContent>
                </Select>
                <Button onClick={handleSearch} className="sm:w-auto">
                  查询进度
                </Button>
              </div>
              <div className="flex flex-wrap gap-2">
                <p className="w-full text-sm text-muted-foreground">快速查询示例：</p>
                {filteredReimbursements.map((record) => (
                  <Button
                    key={record.id}
                    variant="outline"
                    size="sm"
                    onClick={() => {
                      setReimbursementId(record.id)
                      setCurrentData(record)
                    }}
                  >
                    {record.id} ({record.statusText})
                  </Button>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>

        {currentData && (
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
                  <div className="flex-1">
                    <div className="flex flex-wrap items-center gap-3">
                      <CardTitle>报销单号：{currentData.id}</CardTitle>
                      {getStatusBadge(currentData.status, currentData.statusText)}
                      {getRiskBadge(currentData.riskType, currentData.riskLabel)}
                    </div>
                    <CardDescription className="mt-2">
                      申请人：{currentData.applicant} | 报销金额：{currentData.amount}
                    </CardDescription>
                  </div>
                  <div className="flex items-center gap-2 rounded-lg bg-primary/10 px-4 py-2 text-sm font-medium text-primary">
                    <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                      />
                    </svg>
                    {currentData.estimatedCompletion}
                  </div>
                </div>
                <div className="mt-4 flex flex-wrap gap-2">
                  {(currentData.status === "in-progress" || currentData.status === "approved") && (
                    <Dialog>
                      <DialogTrigger asChild>
                        <Button variant="outline" size="sm">
                          <svg className="mr-2 h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                            />
                          </svg>
                          查看审核日志
                        </Button>
                      </DialogTrigger>
                      <DialogContent>
                        <DialogHeader>
                          <DialogTitle>审核日志</DialogTitle>
                          <DialogDescription>报销单号：{currentData.id}</DialogDescription>
                        </DialogHeader>
                        <div className="space-y-4">
                          {currentData.auditLog.map((log, index) => (
                            <div key={index} className="flex items-start gap-3 border-b pb-3 last:border-0">
                              <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary/10 text-xs font-medium text-primary">
                                {index + 1}
                              </div>
                              <div className="flex-1">
                                <div className="flex items-center justify-between">
                                  <p className="font-medium">{log.step}</p>
                                  <Badge
                                    variant={
                                      log.result === "通过"
                                        ? "default"
                                        : log.result === "失败"
                                          ? "destructive"
                                          : "secondary"
                                    }
                                  >
                                    {log.result}
                                  </Badge>
                                </div>
                                <p className="mt-1 text-sm text-muted-foreground">{log.detail}</p>
                                <p className="mt-1 text-xs text-muted-foreground">耗时：{log.time}</p>
                              </div>
                            </div>
                          ))}
                        </div>
                      </DialogContent>
                    </Dialog>
                  )}
                  {currentData.status === "rejected" && (
                    <Button size="sm" asChild>
                      <Link href="/reimbursement-upload">
                        <svg className="mr-2 h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12"
                          />
                        </svg>
                        重新提交
                      </Link>
                    </Button>
                  )}
                </div>
              </CardHeader>
            </Card>

            {currentData.status === "rejected" && currentData.rejectionReason && (
              <Card className="border-destructive">
                <CardHeader>
                  <CardTitle className="text-destructive">拒绝原因</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">{currentData.rejectionReason}</p>
                </CardContent>
              </Card>
            )}

            <Card>
              <CardHeader>
                <CardTitle>处理进度</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="relative space-y-8">
                  {currentData.stages.map((stage, index) => (
                    <div key={stage.id} className="relative flex gap-4">
                      {index < currentData.stages.length - 1 && (
                        <div
                          className={`absolute left-5 top-12 h-full w-0.5 ${
                            stage.status === "completed"
                              ? "bg-primary"
                              : stage.status === "rejected"
                                ? "bg-destructive"
                                : "bg-border"
                          }`}
                        />
                      )}

                      <div className="relative z-10 flex-shrink-0">
                        <div
                          className={`flex h-10 w-10 items-center justify-center rounded-full border-2 ${
                            stage.status === "completed"
                              ? "border-primary bg-primary text-white"
                              : stage.status === "in-progress"
                                ? "border-primary bg-white text-primary"
                                : stage.status === "rejected"
                                  ? "border-destructive bg-destructive text-white"
                                  : "border-border bg-white text-muted-foreground"
                          }`}
                        >
                          {stage.status === "completed" ? (
                            <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                            </svg>
                          ) : stage.status === "in-progress" ? (
                            <div className="h-3 w-3 animate-pulse rounded-full bg-primary" />
                          ) : stage.status === "rejected" ? (
                            <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={2}
                                d="M6 18L18 6M6 6l12 12"
                              />
                            </svg>
                          ) : (
                            <div className="h-3 w-3 rounded-full bg-border" />
                          )}
                        </div>
                      </div>

                      <div className="flex-1 pb-8">
                        <h3
                          className={`text-lg font-semibold ${
                            stage.status === "pending"
                              ? "text-muted-foreground"
                              : stage.status === "rejected"
                                ? "text-destructive"
                                : "text-foreground"
                          }`}
                        >
                          {stage.name}
                        </h3>
                        <p
                          className={`mt-1 text-sm ${
                            stage.status === "rejected" ? "text-destructive" : "text-muted-foreground"
                          }`}
                        >
                          {stage.description}
                        </p>
                        {stage.timestamp && <p className="mt-2 text-xs text-muted-foreground">{stage.timestamp}</p>}
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="flex flex-col items-center justify-between gap-4 py-6 sm:flex-row">
                <div>
                  <h3 className="font-semibold text-foreground">遇到问题？</h3>
                  <p className="text-sm text-muted-foreground">联系客服获取帮助</p>
                </div>
                <Button variant="outline">联系客服</Button>
              </CardContent>
            </Card>
          </div>
        )}

        {!currentData && (
          <Card className="py-12">
            <CardContent className="flex flex-col items-center justify-center text-center">
              <svg
                className="mb-4 h-16 w-16 text-muted-foreground"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={1.5}
                  d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"
                />
              </svg>
              <h3 className="mb-2 text-lg font-semibold text-foreground">输入报销单号查询进度</h3>
              <p className="text-sm text-muted-foreground">您可以在报销申请成功后获得报销单号</p>
            </CardContent>
          </Card>
        )}
      </main>

      <Footer />
    </div>
  )
}
