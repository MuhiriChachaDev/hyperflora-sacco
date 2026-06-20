import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/db'
import { logAudit } from '@/lib/security'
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
