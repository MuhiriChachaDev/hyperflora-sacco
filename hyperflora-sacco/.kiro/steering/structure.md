# File & Folder Structure

app/
├── (public)/               # Marketing site
│   ├── page.tsx            # Homepage
│   ├── about/page.tsx
│   ├── services/page.tsx
│   ├── membership/page.tsx
│   ├── news/page.tsx
│   ├── faqs/page.tsx
│   ├── careers/page.tsx
│   ├── contact/page.tsx
│   ├── testimonials/page.tsx
│   ├── leadership/page.tsx
│   └── privacy/page.tsx
├── (member)/               # Authenticated member portal
│   ├── dashboard/page.tsx
│   ├── loans/page.tsx
│   ├── savings/page.tsx
│   └── profile/page.tsx
├── api/
│   ├── auth/[...nextauth]/route.ts
│   ├── contact/route.ts
│   ├── loan-application/route.ts
│   └── newsletter/route.ts
├── layout.tsx
└── globals.css

components/
├── ui/                     # shadcn primitives
├── layout/                 # Navbar, Footer, Sidebar
├── sections/               # Page-level section components
└── security/               # CSP, rate limit wrappers

lib/
├── auth.ts
├── db.ts
├── security.ts
└── validators.ts

prisma/
└── schema.prisma

public/
├── logo.png
└── images/
