# 🌿 HYPERFLORA SACCO WEBSITE — FULL KIRO WORKSPACE BUILD PROMPT

> **Project:** Hyperflora Regulated NWDT Society Ltd — Official Website  
> **Stack:** Next.js 14 (App Router) + TailwindCSS + Framer Motion + Prisma + PostgreSQL  
> **Security Level:** Enterprise-Grade (Zero Trust Architecture)  
> **Design Language:** Premium ThemeForest-grade — Dark Forest Green × Gold × White  
> **Logo:** `/public/logo.png` (provided — "Hyperflora Regulated NWDT Society Ltd" with lotus/leaf emblem)

---

## 🧠 PROJECT INTELLIGENCE (`.kiro/steering/`)

### `product.md`
```
# Hyperflora SACCO — Product Overview

Hyperflora Regulated NWDT Society Ltd (CS/NO 12760) is a SASRA-regulated 
Savings and Credit Cooperative serving flower farm workers across Kariki Ltd, 
Carzan Ltd, The Flower Source, and Mutimayu Ltd in Kenya.

Core offerings: Savings accounts (Share Capital min. KES 10,000; Member Deposit 
min. KES 500/month), and six loan products (Normal, Short-term, Instant, 
Emergency, Product, Long-Term). Members qualify for loans after 6 months; 
2/3-of-salary rule applies.

The site must project **institutional trust**, **member empowerment**, and 
**Kenyan financial modernity**. It is the SACCO's primary public face and 
member-facing portal.
```

### `tech.md`
```
# Tech Stack

## Frontend
- Next.js 14 (App Router, TypeScript)
- TailwindCSS 3.x with custom design tokens
- Framer Motion for all animations
- shadcn/ui component library
- React Hook Form + Zod for all forms
- next-intl for i18n (English + Swahili ready)

## Backend / API
- Next.js Route Handlers (API Routes)
- Prisma ORM with PostgreSQL (NeonDB or Supabase)
- NextAuth.js v5 with JWT (member portal auth)
- Resend for transactional email
- Africa's Talking SMS gateway for member OTP

## Security
- Arcjet (rate limiting, bot detection, shield)
- next-safe-action for server actions
- CSRF protection on all forms
- Helmet.js security headers
- bcrypt + argon2 for password hashing
- Audit log table for all sensitive actions

## Deployment
- Vercel (primary)
- Cloudflare CDN + WAF in front
- Environment: .env.local (never committed)
```

### `structure.md`
```
# File & Folder Structure

src/
├── app/
│   ├── (public)/               # Marketing site
│   │   ├── page.tsx            # Homepage
│   │   ├── about/page.tsx
│   │   ├── services/page.tsx
│   │   ├── membership/page.tsx
│   │   ├── news/page.tsx
│   │   ├── faqs/page.tsx
│   │   ├── careers/page.tsx
│   │   ├── contact/page.tsx
│   │   ├── testimonials/page.tsx
│   │   ├── leadership/page.tsx
│   │   └── privacy/page.tsx
│   ├── (member)/               # Authenticated member portal
│   │   ├── dashboard/page.tsx
│   │   ├── loans/page.tsx
│   │   ├── savings/page.tsx
│   │   └── profile/page.tsx
│   ├── api/
│   │   ├── auth/[...nextauth]/route.ts
│   │   ├── contact/route.ts
│   │   ├── loan-application/route.ts
│   │   └── newsletter/route.ts
│   ├── layout.tsx
│   └── globals.css
├── components/
│   ├── ui/                     # shadcn primitives
│   ├── layout/                 # Navbar, Footer, Sidebar
│   ├── sections/               # Page-level section components
│   └── security/               # CSP, rate limit wrappers
├── lib/
│   ├── auth.ts
│   ├── db.ts
│   ├── security.ts
│   └── validators.ts
├── prisma/
│   └── schema.prisma
public/
├── logo.png
└── images/
```

---

## 🎨 DESIGN SYSTEM (implement in `tailwind.config.ts`)

### Brand Colors
```typescript
// tailwind.config.ts — extend.colors
colors: {
  forest:  { DEFAULT: '#1A3C2E', light: '#2D6A4F', dark: '#0D1F18' },
  gold:    { DEFAULT: '#C9A84C', light: '#E2C97E', dark: '#9A7A2E' },
  bloom:   { DEFAULT: '#7B2D8B', light: '#9B4DB3', dark: '#531D5E' },  // logo purple accent
  leaf:    { DEFAULT: '#52B788', light: '#74C69D', dark: '#2D6A4F' },
  cream:   { DEFAULT: '#F8F5EE', light: '#FDFCF9', dark: '#EDE8DC' },
  ink:     { DEFAULT: '#0D1F18' },
  muted:   { DEFAULT: '#6B7280' },
  danger:  { DEFAULT: '#DC2626' },
  success: { DEFAULT: '#16A34A' },
}
```

### Typography
```typescript
// tailwind.config.ts — extend.fontFamily
fontFamily: {
  heading:  ['Playfair Display', 'Georgia', 'serif'],         // H1, H2 — authority & elegance
  sub:      ['Plus Jakarta Sans', 'sans-serif'],              // H3–H5, nav — modern clarity
  body:     ['Inter', 'system-ui', 'sans-serif'],             // paragraphs, body copy
  mono:     ['JetBrains Mono', 'monospace'],                  // numbers, loan data tables
}
```

### Import in `app/layout.tsx`
```typescript
import { Playfair_Display, Plus_Jakarta_Sans, Inter, JetBrains_Mono } from 'next/font/google'
```

### Signature Design Element
> **"The Living Line"** — a botanical SVG vine/leaf motif that runs as a vertical accent 
> on the left edge of hero sections and major content breaks, animated with a slow draw-on 
> stroke effect. It echoes the SACCO's flower farming roots and differentiates every page.

---

## 🔐 SECURITY ARCHITECTURE

### `src/lib/security.ts` — Implement fully
```typescript
// 1. Arcjet middleware — rate limiting + bot shield
import arcjet, { shield, detectBot, fixedWindow } from "@arcjet/next"

export const aj = arcjet({
  key: process.env.ARCJET_KEY!,
  rules: [
    shield({ mode: "LIVE" }),
    detectBot({ mode: "LIVE", allow: ["CATEGORY:SEARCH_ENGINE"] }),
    fixedWindow({ mode: "LIVE", window: "1m", max: 60 }),
  ],
})

// 2. All API routes must call:
const decision = await aj.protect(req)
if (decision.isDenied()) return NextResponse.json({ error: "Forbidden" }, { status: 403 })
```

### `middleware.ts` — Root middleware
```typescript
import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

export function middleware(request: NextRequest) {
  const response = NextResponse.next()

  // Security Headers
  response.headers.set('X-Frame-Options', 'DENY')
  response.headers.set('X-Content-Type-Options', 'nosniff')
  response.headers.set('Referrer-Policy', 'strict-origin-when-cross-origin')
  response.headers.set('Permissions-Policy', 'camera=(), microphone=(), geolocation=()')
  response.headers.set('Strict-Transport-Security', 'max-age=63072000; includeSubDomains; preload')
  response.headers.set(
    'Content-Security-Policy',
    "default-src 'self'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; font-src 'self' https://fonts.gstatic.com; img-src 'self' data: blob:; connect-src 'self';"
  )

  // Protect member portal
  const isPortalRoute = request.nextUrl.pathname.startsWith('/dashboard') ||
    request.nextUrl.pathname.startsWith('/loans') ||
    request.nextUrl.pathname.startsWith('/savings')

  if (isPortalRoute) {
    // NextAuth session check handled by auth() in each page
  }

  return response
}
```

### `prisma/schema.prisma` — Include AuditLog
```prisma
model AuditLog {
  id         String   @id @default(cuid())
  userId     String?
  action     String
  resource   String
  ipAddress  String?
  userAgent  String?
  metadata   Json?
  createdAt  DateTime @default(now())
}

model Member {
  id            String   @id @default(cuid())
  memberNo      String   @unique
  fullName      String
  email         String   @unique
  phone         String
  idNumber      String   @unique
  employer      Employer
  passwordHash  String
  role          Role     @default(MEMBER)
  createdAt     DateTime @default(now())
  updatedAt     DateTime @updatedAt
  loanApplications LoanApplication[]
}

enum Employer {
  KARIKI_LTD
  CARZAN_LTD
  THE_FLOWER_SOURCE
  MUTIMAYU_LTD
}

enum Role {
  MEMBER
  ADMIN
  STAFF
}

model LoanApplication {
  id           String   @id @default(cuid())
  memberId     String
  member       Member   @relation(fields: [memberId], references: [id])
  loanType     LoanType
  amount       Float
  purpose      String
  status       AppStatus @default(PENDING)
  submittedAt  DateTime @default(now())
  reviewedAt   DateTime?
}

enum LoanType {
  NORMAL
  SHORT_TERM
  INSTANT
  EMERGENCY
  PRODUCT
  LONG_TERM
}

enum AppStatus {
  PENDING
  UNDER_REVIEW
  APPROVED
  REJECTED
  DISBURSED
}
```

---

## 📄 PAGE-BY-PAGE SPECIFICATIONS

---

### PAGE 1 — HOMEPAGE (`app/(public)/page.tsx`)

**Hero Section**
- Full-viewport height
- Background: deep forest green (`#1A3C2E`) with a subtle bokeh/bloom overlay image (flower farm at golden hour)
- Logo centered top, then large Playfair Display headline:
  > **"Rooted in the Fields. Growing Your Future."**
- Subtext: *"Hyperflora Unites workers from Kenya's flower farms — Kariki Ltd, Carzan Ltd, The Flower Source and Mutimayu Ltd — offering trusted financial services, savings and loans tailored for you."*
- Two CTAs: `[Become a Member]` (gold, filled) + `[Explore Our Services]` (ghost, white border)
- Animated "Living Line" botanical SVG on the right edge, drawing in on load (Framer Motion `pathLength`)

**Stats Bar** (below hero, cream background)
- 4 animated counters: `4+ Partner Farms` | `6 Loan Products` | `SASRA Regulated` | `Est. Savings from KES 500/mo`
- Font: JetBrains Mono for numbers, Inter for labels

**Services Preview** (3-column grid)
- Card 1: Savings — leaf icon, short description, link to /services
- Card 2: Loans — building/coins icon, short description
- Card 3: Member Benefits — shield icon, short description
- Cards: white bg, forest-green border-left accent, hover lifts with gold shadow

**Loan Calculator Widget** (interactive, inline)
```
Build a live loan repayment calculator:
- Inputs: Loan Type (dropdown), Amount (slider KES 1K – 5M), Repayment Period
- Output: Monthly installment, Total interest, Total repayable
- Formula: PMT = P × r × (1+r)^n / ((1+r)^n - 1) [reducing balance]
- Style: dark forest card with gold accent numbers
```

**News & Announcements** (2-column: featured card + list)
- Seeded data: "AGM Announcement", "Dividend Updates"
- Pull from `/api/news` (admin-managed via CMS table in DB)

**Testimonials Carousel** (Framer Motion, auto-scroll)
- 3 placeholder member quotes with avatar initials
- Background: bloom purple gradient section

**CTA Banner**
- "Ready to start saving?" — gold background, forest text, Join Now button

---

### PAGE 2 — ABOUT US (`app/(public)/about/page.tsx`)

**Sections:**
1. **Mission & Vision** — split layout, left text / right decorative lotus motif SVG
   - Mission: *"To empower our members financially through accessible, affordable, and sustainable financial solutions."*
   - Vision: *"To be the leading SACCO for flower farm workers in Kenya."*

2. **Core Values** — 4 icon cards: Integrity | Transparency | Member Empowerment | Accountability

3. **SACCO History** — timeline component (vertical, scroll-triggered Framer Motion reveals)
   - Covers formation, SASRA registration (CS/NO 12760), growth milestones

4. **Statistical Dashboard** (animated on scroll)
   - Member count, loans disbursed, total savings, years active — placeholder data, admin-editable

5. **SASRA Regulation Badge** — prominent trust signal: "Regulated by SASRA | CS/NO 12760"

---

### PAGE 3 — SERVICES (`app/(public)/services/page.tsx`)

**Loans Section** — tabbed interface (Normal / Short-Term / Instant / Emergency / Product / Long-Term)

For each loan tab, display:
```
Loan Type Card:
- Max Amount
- Repayment Period
- Interest Rate
- Issuance Frequency
- "Apply Now" button (links to loan application form / member portal)
```

**Loan Data (seed into tabs):**
| Loan | Max Amount | Period | Interest | Issuance |
|------|-----------|--------|----------|----------|
| Normal | KES 5,000,000 | 48 months | 1% p.m. reducing | Monthly |
| Short-Term | KES 60,000 | 6 months | 2.5% p.m. reducing | Weekly |
| Instant | KES 5,000,000 | 24 months | 2.5% p.m. reducing | Daily |
| Emergency | KES 50,000 | 12 months | 1% p.m. reducing | Daily |
| Product | KES 1,000,000 | 12 months | 1% p.m. reducing | Monthly |
| Long-Term | KES 5,000,000 | 60 months | 1% p.m. reducing | Monthly |

**Eligibility:** 6 months membership, 2/3 salary rule, 100% guarantee required

**Loan Application Process** — vertical stepper component (8 steps as outlined in doc)

**Savings Section**
- Share Capital card: min. KES 10,000
- Member Deposit card: min. KES 500/month
- Benefits: dividends on shares, interest on deposits

---

### PAGE 4 — MEMBERSHIP (`app/(public)/membership/page.tsx`)

**Benefits Grid** (6 cards, icon + title + description):
1. Access to Affordable Loans (3× deposits)
2. Strong Saving Culture
3. Dividends & Interest Earnings
4. Ownership & Decision-Making Power
5. Financial Security & Emergency Support
6. Opportunity to Build Wealth

**How to Join** — 3-step visual process:
1. Download & fill membership form
2. Pay registration fee (KES 500 entrance fee)
3. Start contributing (Share Capital + Monthly Deposit)

**Membership Form** (React Hook Form + Zod):
- Fields: Full Name, ID Number, Phone, Email, Employer (dropdown: Kariki/Carzan/Flower Source/Mutimayu), Deposit Amount
- Submit → POST `/api/membership-inquiry` → Email notification to SACCO admin + confirmation to applicant via Resend

---

### PAGE 5 — LEADERSHIP (`app/(public)/leadership/page.tsx`)

> ⚠️ **No member photos provided yet** — use elegant initial-avatar placeholders styled as circular cards with forest-green background and gold initials. Photo upload slots ready for admin to fill via CMS.

**Board of Directors Section**
| Name | Role |
|------|------|
| Andrew Fernandes (AF) | Chairman of the Board |
| Peterson Thuita (PT) | Vice Chairman |
| Zilper Otieno (ZO) | Treasurer |
| Peter Kayai (PK) | Secretary |
| Geoffrey Ayili (GA) | Board Member |
| Joseph Wahome (JW) | Board Member |

**Credit Committee**
| Dennis Rotich (DR) | Credit Chairperson |
| Kevin Otieno (KO) | Credit Member |
| Jane Nkatha (JN) | Credit Secretary |

**Management**
| Peninah Kithinji (PK) | SACCO Administrator |
| Moses Gichohi (MG) | SACCO Clerk |

**Supervisory Committee**
| Samuel Kamau (SK) | Chair |
| Mary Kaane (MK) | Secretary & Flower Source Delegate |
| Stanley Rotich (SR) | Member |

**Delegates Section** (collapsible accordion by Farm):
- Kariki Molo: Mary Jeptoo, Evans Makendo, Hilda Rotich
- Kariki Thika: Lewis Komen, Risper Miroro, Joash Nyayiemi
- Kariki Naivasha: Deborah Osuku
- KS Farm: Patrick Oluoch, Stephen Nderitu, Stephen Wanjala, Paul Nyamweya, Eglen Mutimba, Mercy Nyambura
- Naivasha Farm: Newton Muyokha Amulavu
- ST Farm: Moses Menge, Hannah Kariuki
- Carzan MR: Peter Mutua, Maureen Cherop

---

### PAGE 6 — NEWS & ANNOUNCEMENTS (`app/(public)/news/page.tsx`)

- Fetch from DB (admin-managed posts)
- Seed: "AGM Announcement", "Dividend Updates"
- Card layout: thumbnail placeholder, date, category badge, excerpt, "Read More"
- Pagination (10 per page)
- Announcement banner pinned at top for urgent notices

---

### PAGE 7 — FAQs (`app/(public)/faqs/page.tsx`)

Accordion component with these seeded questions:

```
Q: What is a SACCO?
A: A SACCO (Savings and Credit Cooperative Organization) is a member-owned financial 
   cooperative that promotes savings and provides affordable credit to its members. 
   Profits are shared back to members as dividends.

Q: How do I become a member?
A: Fill out a membership form, pay a one-time registration fee of KES 500, 
   and begin your Share Capital contribution.

Q: Is my money safe in a SACCO?
A: Yes. Hyperflora SACCO is regulated by SASRA in Kenya under CS/NO 12760.

Q: Can I withdraw my savings anytime?
A: Member deposits require 60 days' notice. Share Capital cannot be withdrawn 
   but can be transferred to another member upon exit.

Q: What loans can I access?
A: We offer 6 loan products: Normal, Short-Term, Instant, Emergency, Product, 
   and Long-Term. Members qualify after 6 months of membership.

Q: What documents do I need for a loan?
A: National ID or passport, recent payslips, and guarantor details and signatures.
```

---

### PAGE 8 — CONTACT (`app/(public)/contact/page.tsx`)

- **Phone:** +254 757 701 852
- **Regulation:** SASRA CS/NO 12760
- Contact Form (React Hook Form + Zod):
  - Name, Email, Phone, Subject, Message
  - Submit → POST `/api/contact` → Arcjet rate-limited (3/hour per IP) → Resend email
  - Honeypot field for bot protection
- Google Maps embed placeholder (SACCO office location)
- Social links (placeholder for Facebook, Twitter/X, WhatsApp Business)

---

### PAGE 9 — CAREERS (`app/(public)/careers/page.tsx`)

- "No current openings" state with elegant illustration
- Job Application form (for future use): Name, Email, CV upload, Role, Cover note
- CV file upload: validate type (PDF only), max 2MB, store in Supabase Storage

---

### PAGE 10 — TESTIMONIALS (`app/(public)/testimonials/page.tsx`)

- Masonry grid of member quotes (seeded placeholders)
- Star ratings (4–5 stars)
- Member initials avatar, name, farm/branch
- Submit Testimonial form (members only — requires login)

---

### PAGE 11 — PRIVACY POLICY (`app/(public)/privacy/page.tsx`)

Use the provided Terms of Use content from document, presented in clean legal-doc layout:
1. Using This Website
2. Not Official Advice
3. Member Login (confidentiality)
4. Loan Applications Online (not automatic approval)
5. Add: Data Protection section (Kenya Data Protection Act 2019 compliance)
6. Add: Cookie Policy (minimal cookies, no tracking)

---

### PAGE 12 — MEMBER PORTAL (`app/(member)/dashboard/page.tsx`)

> Requires NextAuth.js session. Redirect unauthenticated users to `/login`.

**Dashboard:**
- Welcome header: "Welcome back, [Member Name]"
- Savings summary card (Share Capital balance, Member Deposit balance)
- Active loans card (loan type, outstanding balance, next payment date)
- Quick Actions: Apply for Loan | Download Statement | Update Profile

**Loan Application (`/loans/apply`)**
- Multi-step form (3 steps: Loan Details → Documents → Review & Submit)
- Step 1: Loan type, amount (max enforced per type), purpose, repayment period
- Step 2: Upload payslip (PDF), guarantor name + phone
- Step 3: Summary review + T&C checkbox + Submit
- POST → `/api/loan-application` → Arcjet guarded → DB insert + admin email

---

## 🧩 SHARED COMPONENTS

### `components/layout/Navbar.tsx`
- Logo left, nav links center, "Member Login" + "Join Us" buttons right
- Sticky on scroll with backdrop blur
- Mobile: hamburger → slide-over drawer
- Nav Links: Home | About | Services | Membership | Leadership | News | FAQs | Contact

### `components/layout/Footer.tsx`
- 4 columns: Logo + tagline | Quick Links | Services | Contact
- Bottom bar: "© 2025 Hyperflora Regulated NWDT Society Ltd. SASRA Regulated CS/NO 12760"
- Forest green background, gold accents

### `components/sections/LoanCalculator.tsx`
```typescript
// Interactive reducing-balance loan calculator
// PMT = P × r × (1+r)^n / ((1+r)^n - 1)
// Props: loanType, maxAmount, defaultRate, maxMonths
// State: principal (slider), months (slider), rate (auto from loanType)
// Output: monthly payment, total interest, total repayable — animated number transitions
```

### `components/security/RateLimitWrapper.tsx`
- Wraps all forms
- Client-side: disable submit button for 30s after submission
- Shows toast on 429 response: "Too many requests. Please wait before trying again."

---

## ⚙️ ENVIRONMENT VARIABLES (`.env.local`)

```env
DATABASE_URL=
NEXTAUTH_SECRET=
NEXTAUTH_URL=http://localhost:3000

ARCJET_KEY=

RESEND_API_KEY=
RESEND_FROM_EMAIL=noreply@hyperflora.co.ke

AFRICAS_TALKING_API_KEY=
AFRICAS_TALKING_USERNAME=

NEXT_PUBLIC_SITE_URL=https://hyperflora.co.ke
NEXT_PUBLIC_SACCO_PHONE=+254757701852
NEXT_PUBLIC_SASRA_REG=CS/NO 12760
```

---

## 🚀 KIRO SPEC TASKS (`.kiro/specs/`)

### `spec-homepage.md`
```
Feature: Homepage
Requirements:
  - Hero with animated botanical SVG draw-on effect
  - Live loan calculator (reducing balance formula)
  - Animated stats counters (trigger on viewport enter)
  - Services preview cards with hover micro-interactions
  - News feed from DB (2 seeded items)
  - Testimonials auto-scroll carousel
  - Mobile responsive (breakpoints: sm/md/lg/xl)
  - Core Web Vitals: LCP < 2.5s, CLS < 0.1
```

### `spec-security.md`
```
Feature: Security Layer
Requirements:
  - Arcjet middleware on ALL API routes (rate limit + bot detection + shield)
  - CSRF tokens on all POST forms
  - Security headers via middleware.ts (HSTS, CSP, X-Frame-Options, etc.)
  - Honeypot fields on all public forms
  - AuditLog DB writes on: login, logout, loan submission, contact form, membership inquiry
  - Passwords: bcrypt with cost factor 12
  - Sessions: JWT with 24h expiry, refresh token rotation
  - SQL injection prevention: Prisma parameterized queries only — no raw SQL with user input
  - Input sanitization: DOMPurify on any HTML fields
  - File uploads: type whitelist (PDF only), 2MB max, store path not file in DB
```

### `spec-loan-calculator.md`
```
Feature: Interactive Loan Calculator
Formula: Monthly Payment = P × r × (1+r)^n / ((1+r)^n - 1)
  where P = principal, r = monthly interest rate (decimal), n = number of months
Loan Rates:
  Normal:      1.0% pm / max 5,000,000 / max 48 months
  Short-Term:  2.5% pm / max 60,000    / max 6 months
  Instant:     2.5% pm / max 5,000,000 / max 24 months
  Emergency:   1.0% pm / max 50,000    / max 12 months
  Product:     1.0% pm / max 1,000,000 / max 12 months
  Long-Term:   1.0% pm / max 5,000,000 / max 60 months
Outputs: Monthly Installment (KES), Total Interest (KES), Total Repayable (KES)
Validation: amount must not exceed loan type maximum; months must not exceed type maximum
```

---

## 🎯 DESIGN RULES (enforce throughout)

1. **Never** use placeholder Lorem Ipsum — use actual SACCO copy from this spec
2. **Never** show empty states without a CTA or next action
3. **Every** form has: loading state, success state, error state with specific message
4. **Every** number (KES amounts) formatted with `Intl.NumberFormat('en-KE', {style:'currency', currency:'KES'})`
5. **Logo** (`/public/logo.png`) appears in Navbar, Footer, Login page, and PDF/email templates
6. **Hover states** on all interactive elements — use `transition-all duration-200`
7. **Focus rings** visible for keyboard navigation (accessibility)
8. **Reduced motion** respected: `@media (prefers-reduced-motion: reduce)` disables Framer Motion
9. **Color contrast** AA minimum on all text
10. **Mobile-first** — design for 375px up

---

## 📦 INITIAL SEED DATA (`prisma/seed.ts`)

```typescript
// Seed: 2 news posts, 3 testimonials, 6 loan product configs, FAQ entries
const loanProducts = [
  { type: 'NORMAL',     maxAmount: 5000000, maxMonths: 48, monthlyRate: 0.01, issuance: 'Monthly' },
  { type: 'SHORT_TERM', maxAmount: 60000,   maxMonths: 6,  monthlyRate: 0.025, issuance: 'Weekly' },
  { type: 'INSTANT',    maxAmount: 5000000, maxMonths: 24, monthlyRate: 0.025, issuance: 'Daily' },
  { type: 'EMERGENCY',  maxAmount: 50000,   maxMonths: 12, monthlyRate: 0.01,  issuance: 'Daily' },
  { type: 'PRODUCT',    maxAmount: 1000000, maxMonths: 12, monthlyRate: 0.01,  issuance: 'Monthly' },
  { type: 'LONG_TERM',  maxAmount: 5000000, maxMonths: 60, monthlyRate: 0.01,  issuance: 'Monthly' },
]
```

---

## ✅ DEFINITION OF DONE

- [ ] All 12 pages render without errors
- [ ] Loan calculator produces correct PMT figures (test against manual calculation)
- [ ] Contact form delivers email via Resend
- [ ] Membership inquiry form saves to DB + sends admin email
- [ ] Arcjet blocks > 60 requests/min per IP on all API routes
- [ ] AuditLog records all sensitive actions
- [ ] Lighthouse score: Performance ≥ 90, Accessibility ≥ 95, Best Practices ≥ 95, SEO ≥ 90
- [ ] `next build` completes with 0 TypeScript errors
- [ ] Mobile layout correct at 375px, 768px, 1280px
- [ ] Logo appears correctly in Navbar and Footer
- [ ] All SACCO-specific copy (Mission, Vision, Loan rates, Team names) is accurate
- [ ] Security headers verified via securityheaders.com scan
- [ ] No secrets committed to git (`.env.local` in `.gitignore`)

---

*Built for Hyperflora Regulated NWDT Society Ltd | SASRA CS/NO 12760*  
*Prompt authored for Kiro Workspace — Next.js 14 + TailwindCSS + Prisma + Arcjet*
