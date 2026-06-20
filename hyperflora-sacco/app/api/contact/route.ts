import { NextRequest, NextResponse } from 'next/server'
import { contactFormSchema } from '@/lib/validators'
import { prisma } from '@/lib/db'
import { logAudit } from '@/lib/security'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()

    // Validate input
    const result = contactFormSchema.safeParse(body)
    if (!result.success) {
      return NextResponse.json(
        { error: 'Invalid form data', details: result.error.issues },
        { status: 400 }
      )
    }

    const { name, email, phone, subject, message } = result.data

    // Get IP address for audit
    const ipAddress = request.headers.get('x-forwarded-for') || 
                      request.headers.get('x-real-ip') || 
                      'unknown'

    // Save to database
    const submission = await prisma.contactSubmission.create({
      data: {
        name,
        email,
        phone: phone || null,
        subject,
        message,
        ipAddress,
      },
    })

    // Log audit
    await logAudit({
      action: 'CONTACT_FORM_SUBMISSION',
      resource: `ContactSubmission:${submission.id}`,
      ipAddress,
      userAgent: request.headers.get('user-agent') || undefined,
      metadata: { email, subject },
    })

    // TODO: Send email notification using Resend
    // This requires RESEND_API_KEY to be configured
    // Example:
    // import { Resend } from 'resend'
    // const resend = new Resend(process.env.RESEND_API_KEY)
    // await resend.emails.send({
    //   from: 'hyperflorasacco@gmail.com',
    //   to: 'hyperflorasacco@gmail.com',
    //   subject: `Contact Form: ${subject}`,
    //   html: `<p><strong>From:</strong> ${name} (${email})</p><p>${message}</p>`
    // })

    return NextResponse.json({
      success: true,
      message: 'Thank you for contacting us. We will get back to you soon.',
    })
  } catch (error) {
    console.error('Contact form error:', error)
    return NextResponse.json(
      { error: 'Failed to submit contact form' },
      { status: 500 }
    )
  }
}
