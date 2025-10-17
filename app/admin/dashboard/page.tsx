"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Switch } from "@/components/ui/switch"
import { Textarea } from "@/components/ui/textarea"
import { Alert, AlertDescription } from "@/components/ui/alert"

interface RuleConfig {
  outpatientRatio: number
  inpatientRatio: number
  remoteAdjustment: number
  singleVisitLimit: number
  annualLimit: number
  holidayEmergency: boolean
  holidayEmergencyRatio: number
  crossCampus: boolean
  crossCampusRequirements: string
}

export default function AdminDashboard() {
  const router = useRouter()
  const [campus, setCampus] = useState("")
  const [saveSuccess, setSaveSuccess] = useState(false)
  const [config, setConfig] = useState<RuleConfig>({
    outpatientRatio: 90,
    inpatientRatio: 95,
    remoteAdjustment: -5,
    singleVisitLimit: 500,
    annualLimit: 20000,
    holidayEmergency: true,
    holidayEmergencyRatio: 95,
    crossCampus: true,
    crossCampusRequirements: "需提供联培协议复印件及双方高校盖章证明",
  })

  useEffect(() => {
    // Check if user is admin
    const userRole = localStorage.getItem("userRole")
    const userCampus = localStorage.getItem("userCampus")

    if (userRole !== "admin") {
      router.push("/login")
      return
    }

    if (userCampus) {
      setCampus(userCampus)
      // Load saved rules for this campus
      const savedRules = localStorage.getItem(`campus_rules_${userCampus}`)
      if (savedRules) {
        setConfig(JSON.parse(savedRules))
      }
    }
  }, [router])

  const handleSave = () => {
    // Save rules to localStorage
    localStorage.setItem(`campus_rules_${campus}`, JSON.stringify(config))
    setSaveSuccess(true)
    setTimeout(() => setSaveSuccess(false), 3000)
  }

  const handleReset = () => {
    setConfig({
      outpatientRatio: 90,
      inpatientRatio: 95,
      remoteAdjustment: -5,
      singleVisitLimit: 500,
      annualLimit: 20000,
      holidayEmergency: true,
      holidayEmergencyRatio: 95,
      crossCampus: true,
      crossCampusRequirements: "需提供联培协议复印件及双方高校盖章证明",
    })
  }

  const updateConfig = (field: keyof RuleConfig, value: number | boolean | string) => {
    setConfig((prev) => ({ ...prev, [field]: value }))
  }

  if (!campus) {
    return null
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8">
        {/* Page Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-primary">医保报销规则配置 - {campus}</h1>
          <p className="mt-2 text-muted-foreground">配置本校学生医保报销政策和规则，修改后将立即生效</p>
        </div>

        {/* Success Alert */}
        {saveSuccess && (
          <Alert className="mb-6 border-green-500 bg-green-50">
            <AlertDescription className="text-green-800">规则保存成功，将立即生效！</AlertDescription>
          </Alert>
        )}

        {/* Configuration Form */}
        <div className="mx-auto max-w-4xl space-y-6">
          {/* Basic Reimbursement Ratios */}
          <Card>
            <CardHeader>
              <CardTitle>基础报销比例</CardTitle>
              <CardDescription>设置不同就诊类型的报销比例</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid gap-6 md:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="outpatientRatio">门诊报销比例 (%)</Label>
                  <Input
                    id="outpatientRatio"
                    type="number"
                    min="0"
                    max="100"
                    value={config.outpatientRatio}
                    onChange={(e) => updateConfig("outpatientRatio", Number(e.target.value))}
                  />
                  <p className="text-xs text-muted-foreground">设置本校学生门诊费用报销比例</p>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="inpatientRatio">住院报销比例 (%)</Label>
                  <Input
                    id="inpatientRatio"
                    type="number"
                    min="0"
                    max="100"
                    value={config.inpatientRatio}
                    onChange={(e) => updateConfig("inpatientRatio", Number(e.target.value))}
                  />
                  <p className="text-xs text-muted-foreground">设置本校学生住院费用报销比例</p>
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="remoteAdjustment">异地就诊附加比例 (%)</Label>
                <Input
                  id="remoteAdjustment"
                  type="number"
                  min="-10"
                  max="10"
                  value={config.remoteAdjustment}
                  onChange={(e) => updateConfig("remoteAdjustment", Number(e.target.value))}
                />
                <p className="text-xs text-muted-foreground">
                  异地就诊相比本地报销的比例调整（如-5表示低5%，+5表示高5%）
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Limit Settings */}
          <Card>
            <CardHeader>
              <CardTitle>限额设置</CardTitle>
              <CardDescription>设置报销金额上限</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid gap-6 md:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="singleVisitLimit">单次门诊报销上限 (元)</Label>
                  <Input
                    id="singleVisitLimit"
                    type="number"
                    min="0"
                    value={config.singleVisitLimit}
                    onChange={(e) => updateConfig("singleVisitLimit", Number(e.target.value))}
                  />
                  <p className="text-xs text-muted-foreground">单次门诊就诊的最高报销金额</p>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="annualLimit">年度累计报销上限 (元)</Label>
                  <Input
                    id="annualLimit"
                    type="number"
                    min="0"
                    value={config.annualLimit}
                    onChange={(e) => updateConfig("annualLimit", Number(e.target.value))}
                  />
                  <p className="text-xs text-muted-foreground">每学年度累计报销的最高金额</p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Special Scenario Rules */}
          <Card>
            <CardHeader>
              <CardTitle>特殊场景规则</CardTitle>
              <CardDescription>配置寒暑假、联培生等特殊情况的报销规则</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Holiday Emergency */}
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label htmlFor="holidayEmergency">寒暑假急诊报销</Label>
                    <p className="text-xs text-muted-foreground">允许学生在寒暑假期间回家乡就诊并报销</p>
                  </div>
                  <Switch
                    id="holidayEmergency"
                    checked={config.holidayEmergency}
                    onCheckedChange={(checked) => updateConfig("holidayEmergency", checked)}
                  />
                </div>

                {config.holidayEmergency && (
                  <div className="ml-6 space-y-2">
                    <Label htmlFor="holidayEmergencyRatio">寒暑假急诊报销比例 (%)</Label>
                    <Input
                      id="holidayEmergencyRatio"
                      type="number"
                      min="0"
                      max="100"
                      value={config.holidayEmergencyRatio}
                      onChange={(e) => updateConfig("holidayEmergencyRatio", Number(e.target.value))}
                    />
                  </div>
                )}
              </div>

              {/* Cross Campus */}
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label htmlFor="crossCampus">联培生跨校报销</Label>
                    <p className="text-xs text-muted-foreground">允许联合培养学生在合作高校就诊并报销</p>
                  </div>
                  <Switch
                    id="crossCampus"
                    checked={config.crossCampus}
                    onCheckedChange={(checked) => updateConfig("crossCampus", checked)}
                  />
                </div>

                {config.crossCampus && (
                  <div className="ml-6 space-y-2">
                    <Label htmlFor="crossCampusRequirements">跨校报销材料要求</Label>
                    <Textarea
                      id="crossCampusRequirements"
                      value={config.crossCampusRequirements}
                      onChange={(e) => updateConfig("crossCampusRequirements", e.target.value)}
                      placeholder="如'需提供联培协议复印件'"
                      rows={3}
                    />
                  </div>
                )}
              </div>
            </CardContent>
          </Card>

          {/* Action Buttons */}
          <div className="flex justify-center gap-4">
            <Button onClick={handleSave} size="lg" className="w-40">
              保存规则
            </Button>
            <Button onClick={handleReset} variant="outline" size="lg" className="w-40 bg-transparent">
              重置默认
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}
