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
- Prisma ORM with MySQL
- NextAuth.js v5 with JWT (member portal auth)
- Resend for transactional email
- Africa's Talking SMS gateway for member OTP

## Security
- Arcjet (rate limiting, bot detection, shield)
- next-safe-action for server actions
- CSRF protection on all forms
- Helmet.js security headers
- bcrypt for password hashing
- Audit log table for all sensitive actions

## Deployment
- Vercel (primary)
- Cloudflare CDN + WAF in front
- Environment: .env.local (never committed)
