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
      title: 'Annual General Meeting 2025 - Notice to All Members',
      slug: 'agm-2025-notice',
      excerpt:
        'The Hyperflora SACCO Annual General Meeting will be held on Saturday, July 15, 2025. All members are invited to attend.',
      content: `
# Annual General Meeting 2025

Dear Esteemed Members,

This is to notify all members of Hyperflora Regulated NWDT Society Ltd that our Annual General Meeting (AGM) will be held on:

**Date:** Saturday, July 15, 2025  
**Time:** 9:00 AM  
**Venue:** Kariki Farm Main Hall

## Agenda:
1. Confirmation of minutes from previous AGM
2. Chairman's report
3. Financial statements and auditor's report
4. Dividend declaration
5. Election of officials
6. Any other business

All members are encouraged to attend and participate in shaping the future of our SACCO.

For more information, contact: ${process.env.NEXT_PUBLIC_SACCO_PHONE || '+254757701852'}
      `,
      category: 'Announcements',
      isPinned: true,
    },
    {
      title: 'Dividend Updates & Member Benefits for 2024',
      slug: 'dividend-updates-2024',
      excerpt:
        'We are pleased to announce competitive dividend rates for our members based on 2024 performance.',
      content: `
# Dividend Updates for 2024

Dear Members,

The Board of Directors is pleased to announce that following a successful financial year, members will receive:

## Dividends
- **Share Capital Dividend:** 12% per annum
- **Member Deposit Interest:** 8% per annum

## Eligibility
All members who maintained active accounts throughout 2024 are eligible.

## Payment Schedule
Dividends will be credited to member accounts by June 30, 2025.

Thank you for your continued trust and membership in Hyperflora SACCO.
      `,
      category: 'Financial',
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
