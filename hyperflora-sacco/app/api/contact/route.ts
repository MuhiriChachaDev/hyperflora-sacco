import { NextRequest, NextResponse } from 'next/server'
import { contactFormSchema } from '@/lib/validators'
import { prisma } from '@/lib/db'
import { logAudit } from '@/lib/security'
import { rateLimit, getClientIp } from '@/lib/rate-limit'

export async function POST(request: NextRequest) {
  try {
    // Get client IP for rate limiting
    const clientIp = getClientIp(request)
    
    // Apply rate limiting (5 requests per minute)
    const rateLimitResult = rateLimit(clientIp, {
      interval: 60 * 1000, // 1 minute
      maxRequests: 5, // 5 submissions per minute
    })

    if (!rateLimitResult.success) {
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

    // Validate input
    const result = contactFormSchema.safeParse(body)
    if (!result.success) {
      return NextResponse.json(
        { error: 'Invalid form data', details: result.error.issues },
        { status: 400 }
      )
    }

    const { name, email, phone, subject, message, honeypot } = result.data

    // Honeypot check (spam protection)
    if (honeypot) {
      // Silently reject spam
      await logAudit({
        action: 'SPAM_DETECTED',
        resource: 'ContactForm',
        ipAddress: clientIp,
        userAgent: request.headers.get('user-agent') || undefined,
        metadata: { email },
      })
      
      // Return success to fool bots
      return NextResponse.json({
        success: true,
        message: 'Thank you for contacting us.',
      })
    }

    // Save to database
    const submission = await prisma.contactSubmission.create({
      data: {
        name,
        email,
        phone: phone || null,
        subject,
        message,
        ipAddress: clientIp,
      },
    })

    // Log audit
    await logAudit({
      action: 'CONTACT_FORM_SUBMISSION',
      resource: `ContactSubmission:${submission.id}`,
      ipAddress: clientIp,
      userAgent: request.headers.get('user-agent') || undefined,
      metadata: { email, subject },
    })

    return NextResponse.json(
      {
        success: true,
        message: 'Thank you for contacting us. We will get back to you soon.',
      },
      {
        headers: {
          'X-RateLimit-Limit': rateLimitResult.limit.toString(),
          'X-RateLimit-Remaining': rateLimitResult.remaining.toString(),
          'X-RateLimit-Reset': rateLimitResult.reset.toString(),
        },
      }
    )
  } catch (error) {
    console.error('Contact form error:', error)
    return NextResponse.json(
      { error: 'Failed to submit contact form. Please try again later.' },
      { status: 500 }
    )
  }
}
