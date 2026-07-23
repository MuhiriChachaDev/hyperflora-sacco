import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

async function main() {
  console.log('🌱 Starting seed...')

  // Seed Loan Products
  const loanProducts = [
    {
      type: 'NORMAL' as const,
      maxAmount: 5000000,
      maxMonths: 48,
      monthlyRate: 0.01,
      issuance: 'Monthly',
      description: 'Our standard loan product with competitive rates and flexible terms.',
      requirements: '6 months membership, 2/3 salary rule, 100% guarantee required',
    },
    {
      type: 'SHORT_TERM' as const,
      maxAmount: 60000,
      maxMonths: 6,
      monthlyRate: 0.025,
      issuance: 'Weekly',
      description: 'Quick access to short-term funds for immediate needs.',
      requirements: '6 months membership, 2/3 salary rule, 100% guarantee required',
    },
    {
      type: 'INSTANT' as const,
      maxAmount: 5000000,
      maxMonths: 24,
      monthlyRate: 0.025,
      issuance: 'Daily',
      description: 'Fast loan disbursement for urgent financial requirements.',
      requirements: '6 months membership, 2/3 salary rule, 100% guarantee required',
    },
    {
      type: 'EMERGENCY' as const,
      maxAmount: 50000,
      maxMonths: 12,
      monthlyRate: 0.01,
      issuance: 'Daily',
      description: 'Emergency financial support when you need it most.',
      requirements: '6 months membership, 2/3 salary rule, 100% guarantee required',
    },
    {
      type: 'PRODUCT' as const,
      maxAmount: 1000000,
      maxMonths: 12,
      monthlyRate: 0.01,
      issuance: 'Monthly',
      description: 'Loan for purchasing specific products and assets.',
      requirements: '6 months membership, 2/3 salary rule, 100% guarantee required',
    },
    {
      type: 'LONG_TERM' as const,
      maxAmount: 5000000,
      maxMonths: 60,
      monthlyRate: 0.01,
      issuance: 'Monthly',
      description: 'Extended repayment period for major investments and projects.',
      requirements: '6 months membership, 2/3 salary rule, 100% guarantee required',
    },
  ]

  for (const product of loanProducts) {
    await prisma.loanProduct.upsert({
      where: { type: product.type },
      update: product,
      create: product,
    })
  }
  console.log('✓ Loan products seeded')

  // Seed FAQs
  const faqs = [
    {
      question: 'What is a SACCO?',
      answer:
        'A SACCO (Savings and Credit Cooperative Organization) is a member-owned financial cooperative that promotes savings and provides affordable credit to its members. Profits are shared back to members as dividends.',
      order: 1,
      category: 'General',
    },
    {
      question: 'How do I become a member?',
      answer:
        'Fill out a membership form, pay a one-time registration fee of KES 500, and begin your Share Capital contribution of minimum KES 10,000.',
      order: 2,
      category: 'Membership',
    },
    {
      question: 'Is my money safe in a SACCO?',
      answer:
        'Yes. Hyperflora SACCO is regulated by SASRA (Sacco Societies Regulatory Authority) in Kenya under registration number CS/NO 12760, ensuring compliance with financial regulations and standards.',
      order: 3,
      category: 'Security',
    },
    {
      question: 'Can I withdraw my savings anytime?',
      answer:
        'Member deposits require 60 days notice for withdrawal. Share Capital cannot be withdrawn while you are an active member, but can be transferred to another member or refunded upon exit from the SACCO.',
      order: 4,
      category: 'Savings',
    },
    {
      question: 'What loans can I access?',
      answer:
        'We offer 6 loan products: Normal, Short-Term, Instant, Emergency, Product, and Long-Term loans. Members qualify after 6 months of active membership and must meet the 2/3 salary rule.',
      order: 5,
      category: 'Loans',
    },
    {
      question: 'What documents do I need for a loan?',
      answer:
        'You need: National ID or passport, recent payslips (last 3 months), and guarantor details with signatures. Additional documents may be required depending on the loan type.',
      order: 6,
      category: 'Loans',
    },
    {
      question: 'What is the minimum monthly contribution?',
      answer:
        'The minimum monthly member deposit is KES 500. Members are encouraged to contribute more to increase their loan eligibility (up to 3× your deposits).',
      order: 7,
      category: 'Savings',
    },
    {
      question: 'How are dividends calculated?',
      answer:
        'Dividends are declared annually based on the SACCO\'s performance and are distributed proportionally to members based on their Share Capital contributions.',
      order: 8,
      category: 'Returns',
    },
  ]

  for (const faq of faqs) {
    await prisma.fAQ.create({
      data: faq,
    })
  }
  console.log('✓ FAQs seeded')

  // Seed News Posts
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
3. Financial statements and auditor's report
4. Dividend declaration for 2025
5. Election of officials
6. Strategic plan 2026-2028 presentation
7. Any other business

All members are encouraged to attend and participate in shaping the future of our SACCO.

**Important:** Please bring your National ID for verification at the entrance.

For more information, contact: ${process.env.NEXT_PUBLIC_SACCO_PHONE || '+254757701852'}  
Email: hyperflorasacco@gmail.com
      `,
      category: 'Announcements',
      isPinned: true,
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
    },
  ]

  for (const post of newsPosts) {
    await prisma.newsPost.create({
      data: post,
    })
  }
  console.log('✓ News posts seeded')

  // Seed Testimonials
  const testimonials = [
    {
      name: 'Mary Jeptoo',
      farm: 'Kariki Molo',
      rating: 5,
      content:
        'Hyperflora SACCO has transformed my financial life. The loan process is straightforward and the rates are fair. I was able to educate my children thanks to the Normal Loan.',
      isApproved: true,
    },
    {
      name: 'Peter Mutua',
      farm: 'Carzan MR',
      rating: 5,
      content:
        'As a flower farm worker, having access to affordable credit has been a game changer. The SACCO management is transparent and responsive to our needs.',
      isApproved: true,
    },
    {
      name: 'Zilper Otieno',
      farm: 'The Flower Source',
      rating: 5,
      content:
        'The Emergency Loan saved me during a medical crisis. The quick disbursement and understanding staff made all the difference. Proud to be a member!',
      isApproved: true,
    },
  ]

  for (const testimonial of testimonials) {
    await prisma.testimonial.create({
      data: testimonial,
    })
  }
  console.log('✓ Testimonials seeded')

  console.log('🌿 Seed completed successfully!')
}

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
