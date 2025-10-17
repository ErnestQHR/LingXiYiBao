import Link from "next/link"

export function Footer() {
  return (
    <footer className="border-t border-border bg-muted/30">
      <div className="container mx-auto px-4 py-8 md:py-12">
        <div className="grid gap-8 md:grid-cols-3">
          {/* Copyright */}
          <div className="flex items-center justify-center text-center md:justify-start md:text-left">
            <p className="text-sm text-muted-foreground">© 2025 灵犀医保 - 高校医保自动化理赔平台 版权所有</p>
          </div>

          {/* Contact Info */}
          <div className="flex flex-col items-center justify-center gap-2 text-center text-sm text-muted-foreground">
            <p>客服电话：400-XXX-XXXX</p>
            <p>邮箱：support@lingxi-med.com</p>
          </div>

          {/* Policy Links */}
          <div className="flex items-center justify-center gap-4 md:justify-end">
            <Link href="/privacy" className="text-sm text-primary hover:underline">
              隐私政策
            </Link>
            <Link href="/terms" className="text-sm text-primary hover:underline">
              用户协议
            </Link>
            <Link href="/policy" className="text-sm text-primary hover:underline">
              医保政策说明
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
