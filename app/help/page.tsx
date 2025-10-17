"use client"

import { useState } from "react"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"

export default function HelpPage() {
  const [searchQuery, setSearchQuery] = useState("")

  const faqData = [
    {
      id: "1",
      question: "如何提交报销申请？",
      answer:
        "登录系统后，点击'报销申请'按钮，填写相关信息并上传医疗票据照片或PDF文件。系统会自动识别票据信息，您只需确认无误后提交即可。",
    },
    {
      id: "2",
      question: "报销需要多长时间？",
      answer:
        "一般情况下，从提交申请到打款完成需要3-5个工作日。您可以在'进度查询'页面实时查看处理进度。如遇特殊情况可能会延长，系统会及时通知您。",
    },
    {
      id: "3",
      question: "支持哪些医院的报销？",
      answer:
        "支持校医院及合作定点医院的门诊、住院费用报销。具体医院名单请查看'合作医院'页面。如有疑问，请联系客服咨询。",
    },
    {
      id: "4",
      question: "报销比例是多少？",
      answer:
        "报销比例根据医疗项目和医院类型有所不同。校医院门诊一般报销80%，住院报销90%；校外定点医院门诊报销70%，住院报销85%。具体以实际审核结果为准。",
    },
    {
      id: "5",
      question: "上传的票据有什么要求？",
      answer:
        "票据照片需清晰完整，包含医院名称、日期、金额等关键信息。支持JPG、PNG、PDF格式，单个文件不超过10MB。建议使用扫描或高清拍照，避免模糊或反光。",
    },
    {
      id: "6",
      question: "报销被驳回怎么办？",
      answer:
        "如果报销被驳回，系统会显示驳回原因。您可以根据提示修改信息或补充材料后重新提交。如有疑问，可以联系客服获取详细说明。",
    },
    {
      id: "7",
      question: "如何查看报销进度？",
      answer: "在'进度查询'页面输入报销单号即可查看详细进度。您也可以在'我的报销'页面查看所有报销记录及其状态。",
    },
    {
      id: "8",
      question: "报销款项如何发放？",
      answer: "报销款项将直接打入您在系统中绑定的银行账户。请确保账户信息准确无误。一般在审批通过后1-2个工作日内到账。",
    },
  ]

  const contactInfo = [
    {
      title: "客服热线",
      content: "400-123-4567",
      description: "工作日 9:00-18:00",
      icon: (
        <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
          />
        </svg>
      ),
    },
    {
      title: "在线客服",
      content: "support@lingxi.edu.cn",
      description: "24小时在线支持",
      icon: (
        <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
          />
        </svg>
      ),
    },
    {
      title: "办公地址",
      content: "安徽省芜湖市弋江区",
      description: "安徽信息工程学院行政楼3楼",
      icon: (
        <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
          />
        </svg>
      ),
    },
  ]

  const filteredFaq = faqData.filter(
    (item) =>
      item.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.answer.toLowerCase().includes(searchQuery.toLowerCase()),
  )

  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      <main className="container mx-auto px-4 py-8 md:py-12">
        {/* Page Header */}
        <div className="mb-8 text-center">
          <h1 className="text-3xl font-bold text-foreground md:text-4xl">帮助中心</h1>
          <p className="mt-2 text-muted-foreground">常见问题解答与联系方式</p>
        </div>

        {/* Search Bar */}
        <Card className="mb-8">
          <CardContent className="pt-6">
            <div className="relative">
              <svg
                className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                />
              </svg>
              <Input
                placeholder="搜索问题..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>
          </CardContent>
        </Card>

        {/* FAQ Section */}
        <div className="mb-12">
          <h2 className="mb-6 text-2xl font-bold text-foreground">常见问题</h2>
          <Card>
            <CardContent className="pt-6">
              {filteredFaq.length > 0 ? (
                <Accordion type="single" collapsible className="w-full">
                  {filteredFaq.map((item) => (
                    <AccordionItem key={item.id} value={item.id}>
                      <AccordionTrigger className="text-left">{item.question}</AccordionTrigger>
                      <AccordionContent className="text-muted-foreground">{item.answer}</AccordionContent>
                    </AccordionItem>
                  ))}
                </Accordion>
              ) : (
                <div className="py-8 text-center text-muted-foreground">未找到相关问题</div>
              )}
            </CardContent>
          </Card>
        </div>

        {/* Contact Section */}
        <div className="mb-12">
          <h2 className="mb-6 text-2xl font-bold text-foreground">联系我们</h2>
          <div className="grid gap-6 md:grid-cols-3">
            {contactInfo.map((contact, index) => (
              <Card key={index}>
                <CardHeader>
                  <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 text-primary">
                    {contact.icon}
                  </div>
                  <CardTitle className="text-lg">{contact.title}</CardTitle>
                  <CardDescription className="text-base font-medium text-foreground">{contact.content}</CardDescription>
                  <CardDescription>{contact.description}</CardDescription>
                </CardHeader>
              </Card>
            ))}
          </div>
        </div>

        {/* Quick Links Section */}
        <div>
          <h2 className="mb-6 text-2xl font-bold text-foreground">快速链接</h2>
          <div className="grid gap-4 md:grid-cols-2">
            <Card className="transition-shadow hover:shadow-md">
              <CardHeader>
                <CardTitle className="text-lg">报销政策文档</CardTitle>
                <CardDescription>查看详细的报销政策和规定</CardDescription>
              </CardHeader>
              <CardContent>
                <Button variant="outline" className="w-full bg-transparent">
                  查看文档
                </Button>
              </CardContent>
            </Card>
            <Card className="transition-shadow hover:shadow-md">
              <CardHeader>
                <CardTitle className="text-lg">操作指南</CardTitle>
                <CardDescription>学习如何使用灵犀医保平台</CardDescription>
              </CardHeader>
              <CardContent>
                <Button variant="outline" className="w-full bg-transparent">
                  查看指南
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}
