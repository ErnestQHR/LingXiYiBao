import { NextResponse } from "next/server"
import type { NextRequest } from "next/server"

export function middleware(request: NextRequest) {
  // Only run on admin routes
  if (request.nextUrl.pathname.startsWith("/admin")) {
    // In a real app, you would check the session/JWT token
    // For this demo, we'll check localStorage on the client side
    // and redirect if not authorized

    // Since middleware runs on the server, we can't access localStorage
    // So we'll let the page component handle the redirect
    // This is just a placeholder for future server-side auth
    return NextResponse.next()
  }

  return NextResponse.next()
}

export const config = {
  matcher: "/admin/:path*",
}
