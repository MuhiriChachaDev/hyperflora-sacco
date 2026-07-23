# 🚀 PRODUCTION DEPLOYMENT - SECURITY HARDENED

## ✅ PRE-DEPLOYMENT CHECKLIST

### 1. Environment Configuration
- [ ] Update `.env.production` with actual production values
- [ ] Generate secure `NEXTAUTH_SECRET` (32+ random characters)
- [ ] Update `DATABASE_URL` with production database credentials
- [ ] Verify all `NEXT_PUBLIC_*` variables are correct

### 2. Security Audit
- [ ] All API routes have rate limiting
- [ ] Middleware has production security headers
- [ ] Database credentials are strong (16+ characters)
- [ ] No sensitive data in code or comments
- [ ] `.env` files not uploaded to version control

### 3. Code Quality
- [ ] Run `npm run build` locally - verify no errors
- [ ] Check console for warnings
- [ ] Test all forms and functionality
- [ ] Verify member portal link works

---

## 🔒 SECURITY FEATURES IMPLEMENTED

### 1. **Middleware Security Headers**
✅ X-Frame-Options (clickjacking protection)
✅ X-XSS-Protection (XSS attack prevention)
✅ X-Content-Type-Options (MIME sniffing prevention)
✅ Referrer-Policy (referrer leakage prevention)
✅ Content-Security-Policy (XSS & injection prevention)
✅ Strict-Transport-Security (HTTPS enforcement)
✅ Permissions-Policy (browser feature control)

### 2. **API Rate Limiting**
✅ Contact form: 5 requests/minute per IP
✅ Membership inquiry: 5 requests/minute per IP
✅ Rate limit headers in responses
✅ Automatic cleanup of old entries

### 3. **Input Validation**
✅ Zod schema validation on all forms
✅ SQL injection prevention (Prisma ORM)
✅ XSS prevention (React auto-escaping)
✅ Honeypot fields for spam protection

### 4. **Database Security**
✅ Prepared statements (Prisma)
✅ Connection pooling
✅ Audit logging for sensitive actions
✅ IP address tracking

---

## 📦 FILES TO UPLOAD TO CPANEL

### ✅ UPLOAD THESE:

**Folders:**
```
app/
components/
lib/
public/
prisma/
```

**Root Files:**
```
.htaccess
.env.production (rename to .env.local on server)
components.json
eslint.config.mjs
middleware.ts
next.config.js
next-env.d.ts
package.json
package-lock.json
postcss.config.mjs
server.js
tailwind.config.ts
tsconfig.json
```

### ❌ DO NOT UPLOAD:

```
node_modules/
.next/
.git/
.vscode/
.env.local (your local file)
*.md files (optional - for documentation only)
```

---

## 🛠️ CPANEL DEPLOYMENT STEPS

### Step 1: Prepare Environment File

1. **On your server**, rename `.env.production` to `.env.local`
2. **Update these critical values:**

```bash
# Database (REQUIRED)
DATABASE_URL="mysql://YOUR_DB_USER:YOUR_SECURE_PASSWORD@localhost:3306/YOUR_DATABASE"

# Security (REQUIRED - Generate random string)
NEXTAUTH_SECRET="GENERATE_RANDOM_32_CHARACTER_STRING_HERE"

# Site URL (REQUIRED)
NEXT_PUBLIC_SITE_URL="https://hyperflorasacco.com"
NEXTAUTH_URL="https://hyperflorasacco.com"
```

**Generate secure NEXTAUTH_SECRET:**
```bash
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

### Step 2: Database Setup

```bash
# In cPanel Terminal
cd ~/Hyperflora

# Generate Prisma Client
npx prisma generate

# Push database schema
npx prisma db push

# Seed database with initial data
npx prisma db seed
```

### Step 3: Install Dependencies

```bash
# In cPanel Node.js App or Terminal
npm install --production

# Verify installation
npm list --depth=0
```

### Step 4: Build Application

```bash
# Build for production
npm run build

# Verify build success
ls -la .next/
```

### Step 5: Configure Node.js App

**In cPanel → Setup Node.js App:**

```
Node.js Version: 22.22.3 (recommended)
Application Mode: Production
Application Root: Hyperflora
Application URL: hyperflorasacco.com
Application Startup File: server.js
```

### Step 6: Environment Variables (in Node.js App)

Add these in cPanel Node.js App → Environment Variables:

```
NODE_ENV=production
DATABASE_URL=mysql://user:pass@localhost:3306/database
NEXT_PUBLIC_SITE_URL=https://hyperflorasacco.com
```

### Step 7: Start Application

Click **"Start App"** or **"Restart App"**

---

## 🔍 POST-DEPLOYMENT VERIFICATION

### Test These Features:

```
□ Homepage loads correctly
□ All navigation links work
□ Member Login opens portal in new tab
□ Contact form submits successfully
□ News articles display
□ Savings page loads
□ Loans page with tabs works
□ Images load properly
□ Mobile responsive works
□ SSL certificate active (HTTPS)
□ No console errors
```

### Security Tests:

```
□ Try submitting contact form 6+ times rapidly (should rate limit)
□ Check HTTP headers include security headers
□ Verify HTTPS redirect works
□ Test honeypot spam protection
□ Check .env file not accessible via URL
```

---

## 🔒 SECURITY BEST PRACTICES

### 1. **Database Security**
- Use strong passwords (16+ characters, mixed case, numbers, symbols)
- Limit database user privileges (only what's needed)
- Regular backups (daily recommended)
- Monitor for unusual activity

### 2. **File Permissions**
```bash
# Set correct permissions
chmod 755 ~/Hyperflora
chmod 644 ~/Hyperflora/*.js
chmod 644 ~/Hyperflora/*.ts
chmod 600 ~/Hyperflora/.env.local
```

### 3. **Regular Updates**
```bash
# Check for security updates monthly
npm outdated
npm audit
npm audit fix
```

### 4. **Monitoring**
- Check error logs daily: `~/Hyperflora/logs/`
- Monitor database size and performance
- Watch for failed login attempts
- Review audit logs regularly

---

## 🆘 TROUBLESHOOTING

### Issue: "Application Failed to Start"
```bash
# Check logs
tail -f ~/Hyperflora/logs/stderr.log

# Common causes:
- Missing .env.local file
- Wrong database credentials
- Missing dependencies (run npm install)
- Port conflict (check server.js port setting)
```

### Issue: "Cannot Connect to Database"
```bash
# Test database connection
mysql -u YOUR_USER -p -h localhost YOUR_DATABASE

# Verify:
- Database user exists
- Password is correct
- User has ALL PRIVILEGES
- Database exists
```

### Issue: "Rate Limit Not Working"
```bash
# Verify middleware is running
# Check response headers should include:
X-RateLimit-Limit
X-RateLimit-Remaining
X-RateLimit-Reset
```

### Issue: "Security Headers Missing"
```bash
# Test headers
curl -I https://hyperflorasacco.com

# Should see:
X-Frame-Options: SAMEORIGIN
X-Content-Type-Options: nosniff
Content-Security-Policy: ...
```

---

## 📊 PERFORMANCE OPTIMIZATION

### 1. **Enable Caching**
Already configured in `.htaccess`:
- Browser caching for static assets
- Gzip compression
- Expires headers

### 2. **Database Optimization**
```sql
-- Add indexes for frequently queried fields
CREATE INDEX idx_news_published ON newsPost(publishedAt);
CREATE INDEX idx_news_slug ON newsPost(slug);
```

### 3. **CDN (Optional)**
Consider Cloudflare for:
- DDoS protection
- CDN caching
- Additional security layer
- Free SSL

---

## 🔐 SECURITY COMPLIANCE

### Data Protection:
✅ Personal data encrypted in transit (HTTPS)
✅ Database credentials never exposed
✅ Audit logging for sensitive actions
✅ IP address tracking for accountability
✅ Rate limiting prevents abuse
✅ Input validation prevents injection attacks

### SASRA Compliance:
✅ Secure member data handling
✅ Audit trails maintained
✅ Access controls implemented
✅ Regular security updates planned

---

## 📞 SUPPORT

**Issues?**
1. Check logs: `~/Hyperflora/logs/`
2. Review this guide
3. Contact hosting support
4. Check cPanel Node.js App status

**Emergency:**
- Stop app immediately if compromised
- Review audit logs
- Change all passwords
- Contact security expert

---

## ✅ DEPLOYMENT COMPLETE!

**Your website is now live with:**
- ✅ Production-ready security headers
- ✅ Rate limiting protection
- ✅ Input validation
- ✅ Audit logging
- ✅ HTTPS enforcement
- ✅ Spam protection
- ✅ Database security

**Congratulations! 🎉**

**Next Steps:**
1. Monitor logs for first 24 hours
2. Test all functionality
3. Setup regular backups
4. Document any custom configurations
5. Plan for regular security updates

---

**Website:** https://hyperflorasacco.com
**Member Portal:** https://memberportal.hyperflorasacco.com:7000/
**Status:** Production Ready 🚀
