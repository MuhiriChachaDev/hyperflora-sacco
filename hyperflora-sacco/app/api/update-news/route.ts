import { NextResponse } from 'next/server'
import { prisma } from '@/lib/db'

export async function POST() {
  try {
    // Delete all existing news posts
    await prisma.newsPost.deleteMany({})

    // Create updated 2026 news posts
    const newsPosts = [
      {
        title: 'Annual General Meeting 2026 - Notice to All Members',
        slug: 'agm-2026-notice',
        excerpt:
          'The Hyperflora SACCO Annual General Meeting will be held on Saturday, July 19, 2026. All members are invited to attend.',
        content: `
# Annual General Meeting 2026

Dear Esteemed Members,

This is to notify all members of Hyperflora Regulated NWDT Society Ltd that our Annual General Meeting (AGM) will be held on:

**Date:** Saturday, July 19, 2026  
**Time:** 9:00 AM  
**Venue:** Kariki Farm Main Hall, Nanyuki

## Agenda:
1. Confirmation of minutes from previous AGM
2. Chairman's report
3. Financial statements and auditor's report for 2025
4. Dividend declaration for 2025
5. Election of officials
6. Strategic plan 2026-2028 presentation
7. Any other business

All members are encouraged to attend and participate in shaping the future of our SACCO.

**Important:** Please bring your National ID for verification at the entrance.

For more information, contact: +254757701852  
Email: hyperflorasacco@gmail.com
        `,
        category: 'Announcements',
        isPinned: true,
        publishedAt: new Date('2026-06-18'),
      },
      {
        title: 'Dividend Updates & Member Benefits for 2025',
        slug: 'dividend-updates-2025',
        excerpt:
          'We are pleased to announce competitive dividend rates for our members based on 2025 performance.',
        content: `
# Dividend Updates for 2025

Dear Members,

The Board of Directors is pleased to announce that following a successful financial year 2025, members will receive:

## Dividends
- **Share Capital Dividend:** 12% per annum
- **Member Deposit Interest:** 8% per annum

## Eligibility
All members who maintained active accounts throughout 2025 are eligible.

## Payment Schedule
Dividends will be credited to member accounts by June 30, 2026.

## Additional Benefits
- Loan processing time reduced to 48 hours
- New instant loan product launched
- Increased loan limits for long-term loans

Thank you for your continued trust and membership in Hyperflora SACCO.

For inquiries, contact us:  
Phone: +254757701852  
Email: hyperflorasacco@gmail.com  
Office: 1076-10400 NANYUKI, KARIKI FARM NANYUKI
        `,
        category: 'Financial',
        isPinned: false,
        publishedAt: new Date('2026-06-18'),
      },
      {
        title: 'New Loan Product: Emergency Medical Loan',
        slug: 'new-emergency-medical-loan-2026',
        excerpt:
          'Introducing our new Emergency Medical Loan with same-day disbursement for urgent medical needs.',
        content: `
# New Emergency Medical Loan Launched

Dear Members,

We are excited to announce the launch of our new **Emergency Medical Loan** product, effective January 15, 2026.

## Features
- **Maximum Amount:** KES 100,000
- **Interest Rate:** 1% per month
- **Repayment Period:** Up to 12 months
- **Disbursement:** Same day (within 4 hours)

## Eligibility
- Active membership (minimum 3 months)
- Medical documentation required
- One guarantor

This product is designed to provide quick financial support during medical emergencies for you and your family.

Apply today at our office or contact us for more information.
        `,
        category: 'Products',
        isPinned: false,
        publishedAt: new Date('2026-03-10'),
      },
    ]

    // Insert new news posts
    for (const post of newsPosts) {
      await prisma.newsPost.create({
        data: post,
      })
    }

    return NextResponse.json({ 
      success: true, 
      message: 'News updated to 2026 successfully!',
      count: newsPosts.length 
    })
  } catch (error) {
    console.error('Error updating news:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to update news' },
      { status: 500 }
    )
  }
}
