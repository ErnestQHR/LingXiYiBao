"use client"

import { useState, useRef, useEffect } from "react"
import Link from "next/link"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"

type Message = {
  id: string
  role: "user" | "assistant"
  content: string
  timestamp: Date
}

export default function HealthAssistantPage() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "1",
      role: "assistant",
      content:
        "您好！我是灵犀医保AI健康助手。我可以帮您查询报销进度、管理健康档案、解答医保政策问题。请问有什么可以帮助您的？",
      timestamp: new Date(),
    },
  ])
  const [inputMessage, setInputMessage] = useState("")
  const [isTyping, setIsTyping] = useState(false)
  const messagesEndRef = useRef<HTMLDivElement>(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  const getAIResponse = (userMessage: string): string => {
    const lowerMessage = userMessage.toLowerCase()

    if (lowerMessage.includes("报销") || lowerMessage.includes("进度")) {
      return "根据您的账户信息，您目前有2笔报销申请正在处理中：\n\n1. 报销单号 RB20240316002（¥1,250.00）- 进行中，预计3月19日完成\n2. 报销单号 RB20240314003（¥620.00）- 已审批，等待打款\n\n您还有1笔已完成的报销记录（RB20240315001，¥850.00）。需要查看详细信息吗？"
    }

    if (lowerMessage.includes("寒暑假") || lowerMessage.includes("居家") || lowerMessage.includes("异地")) {
      return "🏠 寒暑假居家就诊报销政策：\n\n✅ 报销范围：\n- 在户籍所在地或居住地的定点医疗机构就诊\n- 急诊、门诊、住院均可报销\n\n📋 所需材料：\n- 医疗费用发票原件\n- 诊断证明\n- 费用清单\n- 学生证复印件\n- 银行卡信息\n\n💰 报销比例：\n- 门诊：70%\n- 住院：85%\n\n⏰ 报销时限：\n- 返校后30天内提交申请\n\n如需详细指导，可以点击报销申请页面查看完整流程。"
    }

    if (lowerMessage.includes("联培") || lowerMessage.includes("跨校")) {
      return "🎓 联培生跨校报销政策：\n\n✅ 适用对象：\n- 联合培养学生\n- 交换生\n- 访问学者\n\n📋 所需材料：\n- 联培协议复印件\n- 就诊医院发票\n- 诊断证明\n- 学生证（两校）\n\n💡 特别提示：\n- 需在培养学校所在地定点医院就诊\n- 报销比例按照本校标准执行\n- 首次报销需提交联培证明\n\n如有疑问，可联系学校医保办公室：400-XXX-XXXX"
    }

    if (lowerMessage.includes("健康") || lowerMessage.includes("档案") || lowerMessage.includes("体检")) {
      return "您的健康档案概览：\n\n📊 基本信息：\n- 身高：175cm\n- 体重：70kg\n- BMI：22.9（正常范围）\n- 血型：A型\n\n🏥 最近就诊记录：\n- 2024-03-15：感冒，已开药（点击可查看报销进度）\n- 2024-02-20：年度体检，各项指标正常\n\n💊 常用药物：\n- 布洛芬缓释胶囊\n- 维生素C片\n\n📈 健康趋势：\n- 近3个月门诊2次，低于平均水平\n- 建议定期体检，保持健康生活方式\n\n💡 温馨提示：您的健康数据已加密存储，符合《个人信息保护法》要求。"
    }

    if (lowerMessage.includes("政策") || lowerMessage.includes("规定") || lowerMessage.includes("比例")) {
      return "🏥 校园医保报销政策说明：\n\n💰 报销比例：\n- 校医院门诊：90%\n- 校外定点医院门诊：70%\n- 住院：85%-95%\n- 特殊疾病：90%-100%\n\n📋 报销范围：\n- 医疗费用（挂号、检查、治疗）\n- 药品费用（医保目录内）\n- 住院费用（床位、护理等）\n\n⚠️ 报销上限：\n- 单次门诊：最高500元\n- 年度累计：最高50,000元\n\n⏰ 报销时限：\n- 门诊：就诊后30天内\n- 住院：出院后60天内\n\n如需了解更多详情，请访问帮助中心或联系客服。"
    }

    if (lowerMessage.includes("你好") || lowerMessage.includes("您好")) {
      return "您好！很高兴为您服务。我可以帮您：\n\n1. 📊 查询报销进度和历史记录\n2. 🏥 管理个人健康档案\n3. 💡 解答医保政策问题（包括寒暑假、联培生等特殊场景）\n4. 📝 指导报销申请流程\n\n请告诉我您需要什么帮助？"
    }

    return "感谢您的提问。我会尽力为您提供帮助。您可以询问关于报销进度、健康档案、医保政策（包括寒暑假居家就诊、联培生跨校报销等）方面的问题。如果我无法回答，我会为您转接人工客服。"
  }

  const handleSendMessage = async () => {
    if (!inputMessage.trim()) return

    const userMessage: Message = {
      id: Date.now().toString(),
      role: "user",
      content: inputMessage,
      timestamp: new Date(),
    }

    setMessages((prev) => [...prev, userMessage])
    setInputMessage("")
    setIsTyping(true)

    setTimeout(() => {
      const aiResponse: Message = {
        id: (Date.now() + 1).toString(),
        role: "assistant",
        content: getAIResponse(inputMessage),
        timestamp: new Date(),
      }
      setMessages((prev) => [...prev, aiResponse])
      setIsTyping(false)
    }, 1000)
  }

  const quickQuestions = [
    "查询我的报销进度",
    "寒暑假居家就诊怎么报销？",
    "联培生跨校报销需要什么材料？",
    "校医院就诊报销比例",
  ]

  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      <main className="container mx-auto px-4 py-8 md:py-12">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-foreground md:text-4xl">AI健康助手</h1>
          <p className="mt-2 text-muted-foreground">智能问答 · 健康管理 · 贴心服务</p>
        </div>

        <Tabs defaultValue="chat" className="space-y-6">
          <TabsList className="grid w-full grid-cols-2 lg:w-[400px]">
            <TabsTrigger value="chat">智能问答</TabsTrigger>
            <TabsTrigger value="health">健康中心</TabsTrigger>
          </TabsList>

          <TabsContent value="chat" className="space-y-4">
            <Card className="h-[600px] flex flex-col">
              <CardHeader className="border-b">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10">
                    <svg className="h-6 w-6 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z"
                      />
                    </svg>
                  </div>
                  <div>
                    <CardTitle>AI助手</CardTitle>
                    <CardDescription>在线为您服务</CardDescription>
                  </div>
                </div>
              </CardHeader>

              <CardContent className="flex-1 overflow-y-auto p-4 space-y-4">
                {messages.map((message) => (
                  <div key={message.id} className={`flex ${message.role === "user" ? "justify-end" : "justify-start"}`}>
                    <div
                      className={`max-w-[80%] rounded-lg px-4 py-3 ${
                        message.role === "user" ? "bg-primary text-primary-foreground" : "bg-muted text-foreground"
                      }`}
                    >
                      <p className="whitespace-pre-wrap text-sm">{message.content}</p>
                      <p
                        className={`mt-1 text-xs ${
                          message.role === "user" ? "text-primary-foreground/70" : "text-muted-foreground"
                        }`}
                      >
                        {message.timestamp.toLocaleTimeString("zh-CN", {
                          hour: "2-digit",
                          minute: "2-digit",
                        })}
                      </p>
                    </div>
                  </div>
                ))}

                {isTyping && (
                  <div className="flex justify-start">
                    <div className="max-w-[80%] rounded-lg bg-muted px-4 py-3">
                      <div className="flex gap-1">
                        <div className="h-2 w-2 animate-bounce rounded-full bg-muted-foreground [animation-delay:-0.3s]" />
                        <div className="h-2 w-2 animate-bounce rounded-full bg-muted-foreground [animation-delay:-0.15s]" />
                        <div className="h-2 w-2 animate-bounce rounded-full bg-muted-foreground" />
                      </div>
                    </div>
                  </div>
                )}

                <div ref={messagesEndRef} />
              </CardContent>

              <div className="border-t px-4 py-3">
                <p className="mb-2 text-xs text-muted-foreground">快速提问：</p>
                <div className="flex flex-wrap gap-2">
                  {quickQuestions.map((question, index) => (
                    <Button
                      key={index}
                      variant="outline"
                      size="sm"
                      onClick={() => {
                        setInputMessage(question)
                      }}
                    >
                      {question}
                    </Button>
                  ))}
                </div>
              </div>

              <div className="border-t p-4">
                <div className="flex gap-2">
                  <Input
                    placeholder="输入您的问题..."
                    value={inputMessage}
                    onChange={(e) => setInputMessage(e.target.value)}
                    onKeyDown={(e) => e.key === "Enter" && handleSendMessage()}
                  />
                  <Button onClick={handleSendMessage}>发送</Button>
                </div>
              </div>
            </Card>
          </TabsContent>

          <TabsContent value="health" className="space-y-6">
            <Card className="border-primary/20 bg-primary/5">
              <CardContent className="flex items-start gap-3 py-4">
                <svg className="h-5 w-5 shrink-0 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"
                  />
                </svg>
                <div className="flex-1">
                  <p className="text-sm font-medium text-foreground">数据安全提示</p>
                  <p className="mt-1 text-xs text-muted-foreground">
                    健康数据仅用于个性化建议，符合《个人信息保护法》，平台采用端到端加密存储，确保您的隐私安全。
                  </p>
                </div>
              </CardContent>
            </Card>

            <div className="grid gap-4 md:grid-cols-3">
              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">总报销金额</CardTitle>
                  <svg className="h-4 w-4 text-muted-foreground" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                    />
                  </svg>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">¥2,720.00</div>
                  <p className="text-xs text-muted-foreground">本年度累计 · 影响次年保费浮动</p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">就诊次数</CardTitle>
                  <svg className="h-4 w-4 text-muted-foreground" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"
                    />
                  </svg>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">8次</div>
                  <p className="text-xs text-muted-foreground">本年度累计 · 低于平均水平</p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">健康评分</CardTitle>
                  <svg className="h-4 w-4 text-muted-foreground" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
                    />
                  </svg>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">85分</div>
                  <p className="text-xs text-muted-foreground">良好状态 · 可获健康积分奖励</p>
                </CardContent>
              </Card>
            </div>

            {/* Personal Health Profile */}
            <Card>
              <CardHeader>
                <CardTitle>个人健康档案</CardTitle>
                <CardDescription>您的基本健康信息</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid gap-4 md:grid-cols-2">
                  <div className="space-y-2">
                    <p className="text-sm font-medium text-muted-foreground">基本信息</p>
                    <div className="space-y-1 text-sm">
                      <p>
                        <span className="text-muted-foreground">姓名：</span>张三
                      </p>
                      <p>
                        <span className="text-muted-foreground">性别：</span>男
                      </p>
                      <p>
                        <span className="text-muted-foreground">年龄：</span>28岁
                      </p>
                      <p>
                        <span className="text-muted-foreground">血型：</span>A型
                      </p>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <p className="text-sm font-medium text-muted-foreground">体征数据</p>
                    <div className="space-y-1 text-sm">
                      <p>
                        <span className="text-muted-foreground">身高：</span>175cm
                      </p>
                      <p>
                        <span className="text-muted-foreground">体重：</span>70kg
                      </p>
                      <p>
                        <span className="text-muted-foreground">BMI：</span>22.9{" "}
                        <Badge variant="secondary" className="ml-2">
                          正常
                        </Badge>
                      </p>
                      <p>
                        <span className="text-muted-foreground">血压：</span>120/80 mmHg
                      </p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>最近就诊记录</CardTitle>
                <CardDescription>最近3个月的就诊历史（点击可查看报销进度）</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {[
                    {
                      date: "2024-03-15",
                      hospital: "校医院",
                      department: "内科",
                      diagnosis: "急性上呼吸道感染",
                      status: "已完成",
                      reimbursementId: "RB20240315001",
                    },
                    {
                      date: "2024-02-20",
                      hospital: "市人民医院",
                      department: "体检中心",
                      diagnosis: "年度健康体检",
                      status: "已完成",
                      reimbursementId: null,
                    },
                    {
                      date: "2024-01-10",
                      hospital: "校医院",
                      department: "口腔科",
                      diagnosis: "牙齿清洁",
                      status: "已完成",
                      reimbursementId: null,
                    },
                  ].map((record, index) => (
                    <div key={index} className="flex items-start justify-between border-b pb-4 last:border-0">
                      <div className="flex-1 space-y-1">
                        <p className="font-medium">{record.diagnosis}</p>
                        <p className="text-sm text-muted-foreground">
                          {record.hospital} · {record.department}
                        </p>
                        <p className="text-xs text-muted-foreground">{record.date}</p>
                      </div>
                      <div className="flex flex-col items-end gap-2">
                        <Badge variant="secondary">{record.status}</Badge>
                        {record.reimbursementId && (
                          <Button variant="outline" size="sm" asChild>
                            <Link href={`/progress?id=${record.reimbursementId}`}>查看报销</Link>
                          </Button>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Health Recommendations */}
            <Card>
              <CardHeader>
                <CardTitle>健康建议</CardTitle>
                <CardDescription>基于您的健康档案生成的个性化建议</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex gap-3">
                    <div className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full bg-green-500/10">
                      <svg className="h-4 w-4 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                    <div>
                      <p className="font-medium">保持良好的作息习惯</p>
                      <p className="text-sm text-muted-foreground">建议每天保证7-8小时睡眠</p>
                    </div>
                  </div>

                  <div className="flex gap-3">
                    <div className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full bg-blue-500/10">
                      <svg className="h-4 w-4 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M13 10V3L4 14h7v7l9-11h-7z"
                        />
                      </svg>
                    </div>
                    <div>
                      <p className="font-medium">适量运动</p>
                      <p className="text-sm text-muted-foreground">每周至少3次，每次30分钟以上的有氧运动</p>
                    </div>
                  </div>

                  <div className="flex gap-3">
                    <div className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full bg-orange-500/10">
                      <svg className="h-4 w-4 text-orange-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                        />
                      </svg>
                    </div>
                    <div>
                      <p className="font-medium">定期体检</p>
                      <p className="text-sm text-muted-foreground">建议每年进行一次全面健康检查</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </main>

      <Footer />
    </div>
  )
}
