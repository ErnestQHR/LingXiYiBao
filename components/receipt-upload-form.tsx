"use client"

import type React from "react"

import { useState, useCallback } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { FileUploadZone } from "@/components/file-upload-zone"
import { useToast } from "@/hooks/use-toast"

interface FormData {
  patientName: string
  idNumber: string
  hospital: string
  treatmentDate: string
  claimAmount: string
  contactPhone: string
  bankAccount: string
}

interface FormErrors {
  [key: string]: string
}

export function ReceiptUploadForm() {
  const { toast } = useToast()
  const [files, setFiles] = useState<File[]>([])
  const [isUploading, setIsUploading] = useState(false)
  const [formData, setFormData] = useState<FormData>({
    patientName: "",
    idNumber: "",
    hospital: "",
    treatmentDate: "",
    claimAmount: "",
    contactPhone: "",
    bankAccount: "",
  })
  const [errors, setErrors] = useState<FormErrors>({})

  const validateForm = (): boolean => {
    const newErrors: FormErrors = {}

    if (!formData.patientName.trim()) {
      newErrors.patientName = "请输入患者姓名"
    }

    if (!formData.idNumber.trim()) {
      newErrors.idNumber = "请输入身份证号"
    } else if (!/^\d{17}[\dXx]$/.test(formData.idNumber)) {
      newErrors.idNumber = "身份证号格式不正确"
    }

    if (!formData.hospital.trim()) {
      newErrors.hospital = "请输入就诊医院"
    }

    if (!formData.treatmentDate) {
      newErrors.treatmentDate = "请选择就诊日期"
    }

    if (!formData.claimAmount.trim()) {
      newErrors.claimAmount = "请输入理赔金额"
    } else if (isNaN(Number(formData.claimAmount)) || Number(formData.claimAmount) <= 0) {
      newErrors.claimAmount = "请输入有效的金额"
    }

    if (!formData.contactPhone.trim()) {
      newErrors.contactPhone = "请输入联系电话"
    } else if (!/^1[3-9]\d{9}$/.test(formData.contactPhone)) {
      newErrors.contactPhone = "手机号格式不正确"
    }

    if (!formData.bankAccount.trim()) {
      newErrors.bankAccount = "请输入银行账号"
    } else if (!/^\d{16,19}$/.test(formData.bankAccount)) {
      newErrors.bankAccount = "银行账号格式不正确"
    }

    if (files.length === 0) {
      newErrors.files = "请上传至少一张医疗票据"
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleInputChange = (field: keyof FormData, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
    // Clear error when user starts typing
    if (errors[field]) {
      setErrors((prev) => {
        const newErrors = { ...prev }
        delete newErrors[field]
        return newErrors
      })
    }
  }

  const handleFilesChange = useCallback(
    (newFiles: File[]) => {
      setFiles(newFiles)
      if (errors.files) {
        setErrors((prev) => {
          const newErrors = { ...prev }
          delete newErrors.files
          return newErrors
        })
      }
    },
    [errors.files],
  )

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!validateForm()) {
      toast({
        title: "表单验证失败",
        description: "请检查并填写所有必填项",
        variant: "destructive",
      })
      return
    }

    setIsUploading(true)

    // Simulate API call
    try {
      await new Promise((resolve) => setTimeout(resolve, 2000))

      toast({
        title: "提交成功！",
        description: "您的理赔申请已提交，我们将在24小时内完成审核",
      })

      // Reset form
      setFormData({
        patientName: "",
        idNumber: "",
        hospital: "",
        treatmentDate: "",
        claimAmount: "",
        contactPhone: "",
        bankAccount: "",
      })
      setFiles([])
    } catch (error) {
      toast({
        title: "提交失败",
        description: "请稍后重试或联系客服",
        variant: "destructive",
      })
    } finally {
      setIsUploading(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* Step 1: Upload Files */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-primary text-sm font-bold text-primary-foreground">
              1
            </span>
            上传医疗票据
          </CardTitle>
          <CardDescription>支持上传医疗发票、费用清单、诊断证明等文件，支持JPG、PNG、PDF格式</CardDescription>
        </CardHeader>
        <CardContent>
          <FileUploadZone files={files} onFilesChange={handleFilesChange} />
          {errors.files && (
            <Alert variant="destructive" className="mt-4">
              <AlertDescription>{errors.files}</AlertDescription>
            </Alert>
          )}
        </CardContent>
      </Card>

      {/* Step 2: Fill Form */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-primary text-sm font-bold text-primary-foreground">
              2
            </span>
            填写理赔信息
          </CardTitle>
          <CardDescription>请准确填写以下信息，以便我们快速处理您的理赔申请</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="grid gap-6 md:grid-cols-2">
            {/* Patient Name */}
            <div className="space-y-2">
              <Label htmlFor="patientName">
                患者姓名 <span className="text-destructive">*</span>
              </Label>
              <Input
                id="patientName"
                placeholder="请输入患者姓名"
                value={formData.patientName}
                onChange={(e) => handleInputChange("patientName", e.target.value)}
                className={errors.patientName ? "border-destructive" : ""}
              />
              {errors.patientName && <p className="text-sm text-destructive">{errors.patientName}</p>}
            </div>

            {/* ID Number */}
            <div className="space-y-2">
              <Label htmlFor="idNumber">
                身份证号 <span className="text-destructive">*</span>
              </Label>
              <Input
                id="idNumber"
                placeholder="请输入18位身份证号"
                value={formData.idNumber}
                onChange={(e) => handleInputChange("idNumber", e.target.value)}
                maxLength={18}
                className={errors.idNumber ? "border-destructive" : ""}
              />
              {errors.idNumber && <p className="text-sm text-destructive">{errors.idNumber}</p>}
            </div>

            {/* Hospital */}
            <div className="space-y-2">
              <Label htmlFor="hospital">
                就诊医院 <span className="text-destructive">*</span>
              </Label>
              <Input
                id="hospital"
                placeholder="请输入医院名称"
                value={formData.hospital}
                onChange={(e) => handleInputChange("hospital", e.target.value)}
                className={errors.hospital ? "border-destructive" : ""}
              />
              {errors.hospital && <p className="text-sm text-destructive">{errors.hospital}</p>}
            </div>

            {/* Treatment Date */}
            <div className="space-y-2">
              <Label htmlFor="treatmentDate">
                就诊日期 <span className="text-destructive">*</span>
              </Label>
              <Input
                id="treatmentDate"
                type="date"
                value={formData.treatmentDate}
                onChange={(e) => handleInputChange("treatmentDate", e.target.value)}
                className={errors.treatmentDate ? "border-destructive" : ""}
              />
              {errors.treatmentDate && <p className="text-sm text-destructive">{errors.treatmentDate}</p>}
            </div>

            {/* Claim Amount */}
            <div className="space-y-2">
              <Label htmlFor="claimAmount">
                理赔金额 <span className="text-destructive">*</span>
              </Label>
              <Input
                id="claimAmount"
                type="number"
                placeholder="请输入理赔金额（元）"
                value={formData.claimAmount}
                onChange={(e) => handleInputChange("claimAmount", e.target.value)}
                className={errors.claimAmount ? "border-destructive" : ""}
              />
              {errors.claimAmount && <p className="text-sm text-destructive">{errors.claimAmount}</p>}
            </div>

            {/* Contact Phone */}
            <div className="space-y-2">
              <Label htmlFor="contactPhone">
                联系电话 <span className="text-destructive">*</span>
              </Label>
              <Input
                id="contactPhone"
                type="tel"
                placeholder="请输入手机号"
                value={formData.contactPhone}
                onChange={(e) => handleInputChange("contactPhone", e.target.value)}
                maxLength={11}
                className={errors.contactPhone ? "border-destructive" : ""}
              />
              {errors.contactPhone && <p className="text-sm text-destructive">{errors.contactPhone}</p>}
            </div>

            {/* Bank Account */}
            <div className="space-y-2 md:col-span-2">
              <Label htmlFor="bankAccount">
                银行账号 <span className="text-destructive">*</span>
              </Label>
              <Input
                id="bankAccount"
                placeholder="请输入用于接收理赔款的银行账号"
                value={formData.bankAccount}
                onChange={(e) => handleInputChange("bankAccount", e.target.value)}
                className={errors.bankAccount ? "border-destructive" : ""}
              />
              {errors.bankAccount && <p className="text-sm text-destructive">{errors.bankAccount}</p>}
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Submit Button */}
      <div className="flex justify-center">
        <Button
          type="submit"
          size="lg"
          disabled={isUploading}
          className="min-w-[200px] bg-accent text-accent-foreground hover:bg-accent/90"
        >
          {isUploading ? (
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
              提交中...
            </>
          ) : (
            "提交理赔申请"
          )}
        </Button>
      </div>
    </form>
  )
}
