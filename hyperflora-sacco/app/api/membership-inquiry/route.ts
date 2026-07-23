import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/db'
import { logAudit } from '@/lib/security'
import { rateLimit, getClientIp } from '@/lib/rate-limit'
import { z } from 'zod'

const membershipSchema = z.object({
  fullName: z.string().min(2),
  idNumber: z.string().min(6),
  phone: z.string(),
  email: z.string().email(),
  employer: z.enum(['KARIKI_LTD', 'CARZAN_LTD', 'THE_FLOWER_SOURCE', 'MUTIMAYU_LTD']),
  depositAmount: z.number().min(500),
  honeypot: z.string().max(0),
})

export async function POST(request: NextRequest) {
  try {
    // Rate limiting - 5 requests per minute per IP
    const clientIp = getClientIp(request)
    const rateLimitResult = rateLimit(clientIp, {
      interval: 60 * 1000, // 1 minute
      maxRequests: 5, // 5 requests per minute
    })

    if (!rateLimitResult.success) {
      await logAudit({
        action: 'RATE_LIMIT_EXCEEDED',
        resource: 'MembershipInquiry',
        ipAddress: clientIp,
        userAgent: request.headers.get('user-agent') || undefined,
      })

      return NextResponse.json(
        {
          error: 'Too many requests. Please try again later.',
          retryAfter: Math.ceil((rateLimitResult.reset - Date.now()) / 1000),
        },
        {
          status: 429,
          headers: {
            'X-RateLimit-Limit': rateLimitResult.limit.toString(),
            'X-RateLimit-Remaining': rateLimitResult.remaining.toString(),
            'X-RateLimit-Reset': rateLimitResult.reset.toString(),
            'Retry-After': Math.ceil((rateLimitResult.reset - Date.now()) / 1000).toString(),
          },
        }
      )
    }

    const body = await request.json()

    const result = membershipSchema.safeParse(body)
    if (!result.success) {
      return NextResponse.json(
        { error: 'Invalid form data', details: result.error.issues },
        { status: 400 }
      )
    }

    const { fullName, idNumber, phone, email, employer, depositAmount } = result.data

    const ipAddress = request.headers.get('x-forwarded-for') || 
                      request.headers.get('x-real-ip') || 
                      'unknown'

    const inquiry = await prisma.membershipInquiry.create({
      data: {
        fullName,
        idNumber,
        phone,
        email,
        employer,
        depositAmount,
      },
    })

    await logAudit({
      action: 'MEMBERSHIP_INQUIRY_SUBMISSION',
      resource: `MembershipInquiry:${inquiry.id}`,
      ipAddress,
      userAgent: request.headers.get('user-agent') || undefined,
      metadata: { email, employer },
    })

    return NextResponse.json({
      success: true,
      message: 'Thank you for your interest. We will contact you soon.',
    })
  } catch (error) {
    console.error('Membership inquiry error:', error)
    return NextResponse.json(
      { error: 'Failed to submit membership inquiry' },
      { status: 500 }
    )
  }
}
