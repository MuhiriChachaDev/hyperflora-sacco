import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

export function middleware(request: NextRequest) {
  const response = NextResponse.next()

  // Get the host to detect ngrok or localhost
  const host = request.headers.get('host') || ''
  const isNgrok = host.includes('ngrok')
  const isDevelopment = process.env.NODE_ENV === 'development' || host.includes('localhost')

  // Relaxed CSP for development and ngrok
  const cspDirectives = isDevelopment || isNgrok
    ? [
        "default-src 'self'",
        "script-src 'self' 'unsafe-inline' 'unsafe-eval'",
        "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
        "font-src 'self' https://fonts.gstatic.com data:",
        "img-src 'self' data: blob: https:",
        `connect-src 'self' ws: wss: ${isNgrok ? 'https://*.ngrok-free.app https://*.ngrok.io' : ''}`,
        "frame-src 'self' https://www.google.com https://maps.google.com",
      ].join('; ')
    : // Strict CSP for production
      "default-src 'self'; script-src 'self' 'unsafe-inline' 'unsafe-eval'; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; font-src 'self' https://fonts.gstatic.com; img-src 'self' data: blob: https:; connect-src 'self'; frame-src 'self' https://www.google.com https://maps.google.com;"

  // Security Headers
  response.headers.set('X-Frame-Options', 'SAMEORIGIN') // Changed from DENY to allow ngrok
  response.headers.set('X-Content-Type-Options', 'nosniff')
  response.headers.set('Referrer-Policy', 'strict-origin-when-cross-origin')
  response.headers.set('Permissions-Policy', 'camera=(), microphone=(), geolocation=()')
  
  // Only set HSTS in production (not for ngrok/localhost)
  if (!isDevelopment && !isNgrok) {
    response.headers.set(
      'Strict-Transport-Security',
      'max-age=63072000; includeSubDomains; preload'
    )
  }
  
  response.headers.set('Content-Security-Policy', cspDirectives)

  // Protect member portal routes
  const isPortalRoute =
    request.nextUrl.pathname.startsWith('/dashboard') ||
    request.nextUrl.pathname.startsWith('/loans') ||
    request.nextUrl.pathname.startsWith('/savings') ||
    request.nextUrl.pathname.startsWith('/profile')

  if (isPortalRoute) {
    // TODO: Add NextAuth session check
    // For now, just add header
    response.headers.set('X-Protected-Route', 'true')
  }

  return response
}

export const config = {
  matcher: [
    /*
     * Match all request paths except for the ones starting with:
     * - api/auth (NextAuth routes)
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     * - public files (images, etc.)
     */
    '/((?!api/auth|_next/static|_next/image|favicon.ico|.*\\.png$|.*\\.jpg$|.*\\.jpeg$|.*\\.gif$|.*\\.svg$).*)',
  ],
}
