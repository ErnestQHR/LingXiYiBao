import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"

export default function HomePage() {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      {/* Hero Banner */}
      <section className="relative overflow-hidden bg-gradient-to-br from-primary via-primary to-primary/80">
        <div className="container mx-auto px-4 py-16 md:py-24">
          <div className="grid items-center gap-8 md:grid-cols-2">
            {/* Left: Text Content */}
            <div className="space-y-6 text-center md:text-left">
              <h1 className="text-balance text-4xl font-bold text-white md:text-5xl lg:text-6xl">
                高校医保理赔，AI一键搞定
              </h1>
              <p className="text-pretty text-base text-white/90 md:text-lg lg:text-xl">
                告别纸质票据、漫长等待，30秒完成报销申请，进度实时可查
              </p>
              <div className="flex justify-center gap-4 md:justify-start">
                <Button asChild size="lg" className="bg-white text-primary hover:bg-white/90">
                  <Link href="/reimbursement-upload">立即报销</Link>
                </Button>
              </div>
            </div>

            {/* Right: Illustration */}
            <div className="hidden md:flex md:justify-center">
              <div className="relative h-64 w-64 lg:h-80 lg:w-80">
                <svg
                  className="h-full w-full text-white/20"
                  viewBox="0 0 200 200"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <rect x="40" y="40" width="120" height="140" rx="8" stroke="currentColor" strokeWidth="2" />
                  <line x1="60" y1="70" x2="140" y2="70" stroke="currentColor" strokeWidth="2" />
                  <line x1="60" y1="90" x2="140" y2="90" stroke="currentColor" strokeWidth="2" />
                  <line x1="60" y1="110" x2="120" y2="110" stroke="currentColor" strokeWidth="2" />
                  <circle cx="100" cy="150" r="20" stroke="currentColor" strokeWidth="2" />
                  <path d="M90 150 L98 158 L110 142" stroke="currentColor" strokeWidth="2" fill="none" />
                </svg>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Core Features Section */}
      <section className="container mx-auto px-4 py-12 md:py-16 lg:py-20">
        <div className="mx-auto max-w-6xl">
          <div className="grid gap-8 md:grid-cols-2">
            {/* Feature 1: AI Smart Reimbursement */}
            <Card className="transition-transform hover:-translate-y-1">
              <CardHeader>
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                  <svg className="h-6 w-6 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                    />
                  </svg>
                </div>
                <CardTitle>AI智能报销</CardTitle>
                <CardDescription className="text-base">上传票据自动识别信息，无需手动填写关键字段</CardDescription>
              </CardHeader>
            </Card>

            {/* Feature 2: Real-time Progress Tracking */}
            <Card className="transition-transform hover:-translate-y-1">
              <CardHeader>
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                  <svg className="h-6 w-6 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4"
                    />
                  </svg>
                </div>
                <CardTitle>实时进度追踪</CardTitle>
                <CardDescription className="text-base">从提交到打款，各阶段状态透明，手机/电脑同步查看</CardDescription>
              </CardHeader>
            </Card>

            {/* Feature 3: History Records Management */}
            <Card className="transition-transform hover:-translate-y-1">
              <CardHeader>
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                  <svg className="h-6 w-6 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M4 6h16M4 10h16M4 14h16M4 18h16"
                    />
                  </svg>
                </div>
                <CardTitle>历史记录管理</CardTitle>
                <CardDescription className="text-base">查询过往报销明细，支持导出凭证，方便财务核对</CardDescription>
              </CardHeader>
            </Card>

            {/* Feature 4: Campus Health Assistant */}
            <Card className="transition-transform hover:-translate-y-1">
              <CardHeader>
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                  <svg className="h-6 w-6 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
                    />
                  </svg>
                </div>
                <CardTitle>校园健康助手</CardTitle>
                <CardDescription className="text-base">关联校医院体检数据，提供AI健康建议</CardDescription>
              </CardHeader>
            </Card>
          </div>
        </div>
      </section>

      {/* Partner Universities Section */}
      <section className="border-t border-border bg-muted/30 py-12 md:py-16">
        <div className="container mx-auto px-4">
          <h2 className="mb-8 text-center text-2xl font-bold text-foreground md:mb-12 md:text-3xl">已合作高校</h2>
          <div className="mx-auto flex max-w-4xl flex-wrap items-center justify-center gap-8 md:gap-12">
            {["安徽信息工程学院", "XX大学", "XX学院", "XX职业技术学院"].map((university) => (
              <div
                key={university}
                className="flex h-20 w-32 items-center justify-center rounded-lg bg-card p-4 text-center text-sm font-medium text-muted-foreground transition-all hover:text-foreground hover:shadow-md"
              >
                {university}
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
