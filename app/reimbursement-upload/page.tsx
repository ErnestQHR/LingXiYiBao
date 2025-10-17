import { ReceiptUploadForm } from "@/components/receipt-upload-form"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"

export default function ReimbursementUploadPage() {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8 md:py-12">
        <div className="mx-auto max-w-4xl">
          {/* Page Title */}
          <div className="mb-8 text-center">
            <h2 className="mb-3 text-3xl font-bold text-foreground md:text-4xl">医疗费用理赔申请</h2>
            <p className="text-balance text-base text-muted-foreground md:text-lg">
              上传您的医疗票据，AI智能识别，快速完成理赔申请
            </p>
          </div>

          {/* Upload Form */}
          <ReceiptUploadForm />
        </div>
      </main>

      <Footer />
    </div>
  )
}
