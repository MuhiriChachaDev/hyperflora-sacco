# 🌿 Hyperflora SACCO Website

**Official website for Hyperflora Regulated NWDT Society Ltd (SASRA CS/NO 12760)**

A premium Next.js 14 website serving flower farm workers across Kariki Ltd, Carzan Ltd, The Flower Source, and Mutimayu Ltd in Kenya.

## 🚀 Tech Stack

- **Framework:** Next.js 14 (App Router, TypeScript)
- **Styling:** TailwindCSS 4 with custom brand design system
- **Animation:** Framer Motion
- **Database:** MySQL with Prisma ORM
- **Security:** Arcjet (rate limiting, bot detection, shield)
- **Forms:** React Hook Form + Zod validation
- **Auth:** NextAuth.js v5 (member portal - to be configured)
- **Email:** Resend (transactional emails - to be configured)

## 📋 Prerequisites

- Node.js 18+ and npm
- MySQL database server
- Git

## ⚙️ Installation & Setup

### 1. Install Dependencies

```bash
npm install
```

### 2. Database Setup

Make sure MySQL is running on your local machine. The default connection string in `.env.local` is:

```
DATABASE_URL="mysql://root:Muhiri254@localhost:3306/hyperflora_sacco"
```

Create the database:

```bash
# Log into MySQL
mysql -u root -p

# Create the database
CREATE DATABASE hyperflora_sacco;
EXIT;
```

### 3. Initialize Prisma

```bash
# Generate Prisma Client
npm run db:generate

# Push the schema to the database
npm run db:push

# Seed the database with initial data
npm run db:seed
```

### 4. Configure Environment Variables

The `.env.local` file has been created with your MySQL password. Update the following:

- **NEXTAUTH_SECRET**: Generate with `openssl rand -base64 32`
- **ARCJET_KEY**: Sign up at [arcjet.com](https://arcjet.com) for rate limiting/security
- **RESEND_API_KEY**: Sign up at [resend.com](https://resend.com) for email

Optional:
- **AFRICAS_TALKING_API_KEY**: For SMS notifications (future feature)

### 5. Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## 📁 Project Structure

```
hyperflora-sacco/
├── app/
│   ├── (public)/          # Marketing pages (homepage, about, services, etc.)
│   ├── (member)/          # Member portal (dashboard, loans, profile)
│   ├── api/               # API routes
│   ├── layout.tsx         # Root layout
│   └── globals.css        # Global styles + Tailwind config
├── components/
│   ├── ui/                # Reusable UI components (Button, Input, etc.)
│   ├── layout/            # Navbar, Footer
│   ├── sections/          # Page sections (LoanCalculator, etc.)
│   └── security/          # Security wrappers (coming soon)
├── lib/
│   ├── db.ts              # Prisma client
│   ├── utils.ts           # Utilities (formatCurrency, calculateLoanPayment)
│   ├── security.ts        # Arcjet config + audit logging
│   └── validators.ts      # Zod schemas for forms
├── prisma/
│   ├── schema.prisma      # Database schema
│   └── seed.ts            # Seed data
├── .kiro/
│   └── steering/          # Project documentation
└── public/
    └── logo.png           # SACCO logo
```

## 🎨 Design System

### Brand Colors

- **Forest Green** (`#1A3C2E`) - Primary brand color
- **Gold** (`#C9A84C`) - Accent & CTAs
- **Bloom Purple** (`#7B2D8B`) - Logo accent
- **Leaf Green** (`#52B788`) - Secondary accent
- **Cream** (`#F8F5EE`) - Background
- **Ink** (`#0D1F18`) - Text

### Typography

- **Headings (H1, H2):** Playfair Display - authority & elegance
- **Subheadings (H3-H5):** Plus Jakarta Sans - modern clarity
- **Body:** Inter - readability
- **Numbers/Data:** JetBrains Mono - technical precision

## 📄 Available Pages

### Public Pages (Marketing Site)

- `/` - Homepage with hero, stats, services, loan calculator, news, testimonials
- `/about` - Mission, vision, values, SACCO history, SASRA regulation badge
- `/services` - Loan products (6 types) + savings accounts
- `/membership` - Benefits, how to join, membership inquiry form
- `/leadership` - Board, management, committees, farm delegates
- `/news` - News posts and announcements
- `/faqs` - Frequently asked questions
- `/contact` - Contact form + details
- `/careers` - Job openings (future)
- `/testimonials` - Member testimonials
- `/privacy` - Privacy policy & terms of use

### Member Portal (Authenticated - Coming Soon)

- `/dashboard` - Member overview
- `/loans` - Loan applications & history
- `/savings` - Share capital & deposits
- `/profile` - Account settings

## 🔐 Security Features

- **Arcjet Integration:** Rate limiting (60 req/min), bot detection, shield protection
- **Security Headers:** Set via `middleware.ts` (CSP, HSTS, X-Frame-Options, etc.)
- **Audit Logging:** All sensitive actions logged to `AuditLog` table
- **Honeypot Fields:** Bot protection on all public forms
- **Input Validation:** Zod schemas on all form submissions
- **CSRF Protection:** Via NextAuth (to be configured)

## 💾 Database Scripts

```bash
npm run db:generate   # Generate Prisma Client
npm run db:push       # Push schema to database (dev)
npm run db:seed       # Seed initial data
npm run db:studio     # Open Prisma Studio (database GUI)
```

## 🧪 Seeded Data

The seed script (`prisma/seed.ts`) populates:

- **6 Loan Products** with rates, limits, and terms
- **8 FAQs** covering common questions
- **2 News Posts** (AGM notice, dividend updates)
- **3 Testimonials** from members

## 📊 Loan Calculator

The homepage features an interactive loan calculator using the reducing balance formula:

```
Monthly Payment = P × r × (1+r)^n / ((1+r)^n - 1)
```

Where:
- P = Principal amount
- r = Monthly interest rate (decimal)
- n = Number of months

Loan types with rates:
- Normal: 1.0% p.m. | Max: KES 5M | 48 months
- Short-Term: 2.5% p.m. | Max: KES 60K | 6 months
- Instant: 2.5% p.m. | Max: KES 5M | 24 months
- Emergency: 1.0% p.m. | Max: KES 50K | 12 months
- Product: 1.0% p.m. | Max: KES 1M | 12 months
- Long-Term: 1.0% p.m. | Max: KES 5M | 60 months

## 🚢 Deployment

### Vercel (Recommended)

1. Push code to GitHub
2. Import project in Vercel
3. Add environment variables
4. Deploy

### Database (Production)

Use a managed MySQL service:
- **PlanetScale** (recommended - MySQL-compatible, serverless)
- **AWS RDS**
- **DigitalOcean Managed Databases**

Update `DATABASE_URL` in production environment variables.

## 🛠 Development Commands

```bash
npm run dev         # Start dev server
npm run build       # Build for production
npm start           # Start production server
npm run lint        # Run ESLint
```

## 📝 Next Steps (Implementation Phases)

### Phase 1: Core Pages ✅ (Current - Homepage Complete)
- [x] Homepage with all sections
- [x] Loan calculator widget
- [x] Database schema & seed data
- [x] Navbar & Footer
- [ ] About page
- [ ] Services page
- [ ] Membership page
- [ ] Leadership page
- [ ] FAQs page
- [ ] Contact page

### Phase 2: Dynamic Content & Forms
- [ ] Contact form API route + email integration
- [ ] Membership inquiry form + admin notification
- [ ] News page with pagination
- [ ] Testimonials page
- [ ] Careers page

### Phase 3: Member Portal
- [ ] NextAuth.js configuration
- [ ] Login/logout functionality
- [ ] Member dashboard
- [ ] Loan application form (multi-step)
- [ ] Savings overview
- [ ] Profile management

### Phase 4: Admin Panel (Future)
- [ ] Admin authentication
- [ ] News/announcements management
- [ ] Member management
- [ ] Loan application review workflow
- [ ] Reports & analytics

## 📞 Support

For technical issues or questions:
- **Email:** hyperflorasacco@gmail.com
- **Phone:** +254 757 701 852
- **SASRA Registration:** CS/NO 12760

---

**Built for Hyperflora Regulated NWDT Society Ltd**  
*Rooted in the Fields. Growing Your Future.*
