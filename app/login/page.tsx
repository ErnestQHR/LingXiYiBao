"use client"

import type React from "react"

import { useState } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

type UserRole = "student" | "admin"

interface FormData {
  account: string
  password: string
  campus?: string // Added campus field for admin login
}

interface FormErrors {
  [key: string]: string
}

export default function LoginPage() {
  const router = useRouter()
  const [role, setRole] = useState<UserRole>("student")
  const [formData, setFormData] = useState<FormData>({
    account: "",
    password: "",
    campus: "",
  })
  const [errors, setErrors] = useState<FormErrors>({})
  const [showPassword, setShowPassword] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [loginError, setLoginError] = useState("")

  const partnerUniversities = ["安徽信息工程学院", "合肥工业大学", "安徽大学", "中国科学技术大学", "安徽师范大学"]

  const validateForm = (): boolean => {
    const newErrors: FormErrors = {}

    if (!formData.account.trim()) {
      newErrors.account = role === "student" ? "请填写学号" : "请填写管理员账号"
    }

    if (!formData.password.trim()) {
      newErrors.password = "请输入密码"
    } else if (formData.password.length < 6 || formData.password.length > 20) {
      newErrors.password = "密码长度需为6-20位"
    } else if (!/(?=.*[A-Za-z])(?=.*\d)/.test(formData.password)) {
      newErrors.password = "密码需包含字母和数字，长度6-20位"
    }

    if (role === "admin" && !formData.campus) {
      newErrors.campus = "请选择所属高校"
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleInputChange = (field: keyof FormData, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
    setLoginError("")
    if (errors[field]) {
      setErrors((prev) => {
        const newErrors = { ...prev }
        delete newErrors[field]
        return newErrors
      })
    }
  }

  const handleRoleSwitch = (newRole: UserRole) => {
    setRole(newRole)
    setFormData({ account: "", password: "", campus: "" })
    setErrors({})
    setLoginError("")
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoginError("")

    if (!validateForm()) {
      return
    }

    setIsLoading(true)

    try {
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 1500))

      localStorage.setItem("userRole", role)
      localStorage.setItem("userName", role === "student" ? "张三" : "李老师")
      localStorage.setItem("userAccount", formData.account)
      if (role === "admin" && formData.campus) {
        localStorage.setItem("userCampus", formData.campus)
      }

      if (role === "admin") {
        router.push("/admin/dashboard")
      } else {
        router.push("/")
      }
    } catch (error) {
      setLoginError("账号或密码错误,请重试")
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <Card className="w-full max-w-md shadow-lg">
        <CardHeader className="space-y-4 text-center">
          {/* Logo and Brand */}
          <div className="flex flex-col items-center gap-2">
            <h1 className="text-2xl font-bold text-primary">灵犀医保</h1>
            <p className="text-sm text-muted-foreground">AI驱动的高校医保自动化理赔平台</p>
          </div>
          <div className="mx-auto h-px w-4/5 bg-border" />

          <div className="mx-auto flex w-4/5 gap-2 rounded-lg bg-muted p-1">
            <button
              type="button"
              onClick={() => handleRoleSwitch("student")}
              className={`flex-1 rounded-md px-4 py-2 text-sm font-medium transition-all ${
                role === "student"
                  ? "bg-primary text-primary-foreground shadow-sm"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              学生端登录
            </button>
            <button
              type="button"
              onClick={() => handleRoleSwitch("admin")}
              className={`flex-1 rounded-md px-4 py-2 text-sm font-medium transition-all ${
                role === "admin"
                  ? "bg-primary text-primary-foreground shadow-sm"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              管理员端登录
            </button>
          </div>
        </CardHeader>

        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Login Error Alert */}
            {loginError && (
              <Alert variant="destructive">
                <AlertDescription>{loginError}</AlertDescription>
              </Alert>
            )}

            {/* Account Input */}
            <div className="space-y-2">
              <Label htmlFor="account">{role === "student" ? "学号" : "管理员账号"}</Label>
              <Input
                id="account"
                placeholder={role === "student" ? "请输入高校学号" : "请输入高校医保管理后台账号（如教职工工号）"}
                value={formData.account}
                onChange={(e) => handleInputChange("account", e.target.value)}
                className={errors.account ? "border-destructive" : ""}
                disabled={isLoading}
              />
              {errors.account && <p className="text-sm text-destructive">{errors.account}</p>}
            </div>

            {/* Password Input */}
            <div className="space-y-2">
              <Label htmlFor="password">密码</Label>
              <div className="relative">
                <Input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  placeholder="请输入6-20位密码（含字母+数字）"
                  value={formData.password}
                  onChange={(e) => handleInputChange("password", e.target.value)}
                  className={errors.password ? "border-destructive pr-10" : "pr-10"}
                  disabled={isLoading}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                  disabled={isLoading}
                >
                  {showPassword ? (
                    <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.542 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21"
                      />
                    </svg>
                  ) : (
                    <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                      />
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"
                      />
                    </svg>
                  )}
                </button>
              </div>
              {errors.password && <p className="text-sm text-destructive">{errors.password}</p>}
            </div>

            {role === "admin" && (
              <div className="space-y-2">
                <Label htmlFor="campus">
                  所属高校 <span className="text-destructive">*</span>
                </Label>
                <Select value={formData.campus} onValueChange={(value) => handleInputChange("campus", value)}>
                  <SelectTrigger className={errors.campus ? "border-destructive" : ""}>
                    <SelectValue placeholder="请选择管理权限所属高校" />
                  </SelectTrigger>
                  <SelectContent>
                    {partnerUniversities.map((university) => (
                      <SelectItem key={university} value={university}>
                        {university}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                {errors.campus && <p className="text-sm text-destructive">{errors.campus}</p>}
              </div>
            )}

            {/* Login Button */}
            <Button type="submit" className="w-full" size="lg" disabled={isLoading}>
              {isLoading ? (
                <>
                  <svg
                    className="mr-2 h-4 w-4 animate-spin"
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                  >
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                    <path
                      className="opacity-75"
                      fill="currentColor"
                      d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                    />
                  </svg>
                  登录中...
                </>
              ) : (
                "登录"
              )}
            </Button>

            {role === "student" && (
              <>
                {/* Auxiliary Functions */}
                <div className="flex items-center justify-between text-sm">
                  <Link href="/forgot-password" className="text-primary hover:underline">
                    忘记密码？
                  </Link>
                  <div className="flex items-center gap-1">
                    <span className="text-muted-foreground">还未注册？</span>
                    <Link href="/register" className="text-accent hover:underline">
                      申请账号
                    </Link>
                  </div>
                </div>

                {/* Campus Unified Authentication */}
                <div className="relative">
                  <div className="absolute inset-0 flex items-center">
                    <div className="w-full border-t border-border" />
                  </div>
                  <div className="relative flex justify-center text-xs uppercase">
                    <span className="bg-card px-2 text-muted-foreground">或</span>
                  </div>
                </div>

                <Button
                  type="button"
                  variant="outline"
                  className="w-full bg-transparent"
                  size="lg"
                  disabled={isLoading}
                >
                  <svg className="mr-2 h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z"
                    />
                  </svg>
                  校园统一认证
                </Button>
                <p className="text-center text-xs text-muted-foreground">支持教育部统一身份认证（如学信网账号）</p>
              </>
            )}
          </form>
        </CardContent>
      </Card>
    </div>
  )
}
