# 🚀 Hyperflora SACCO - cPanel Deployment Guide

This guide will help you deploy your Next.js website to cPanel hosting.

## 📋 Prerequisites

Before you start, make sure you have:
- ✅ cPanel hosting with Node.js support (minimum Node.js 18.x)
- ✅ MySQL database access
- ✅ Domain name configured
- ✅ SSH access (recommended) or File Manager access
- ✅ Your project files ready

---

## 🎯 Method 1: Using cPanel "Setup Node.js App" (Recommended)

### Step 1: Prepare Your Project for Production

1. **Build your project locally first:**
   ```bash
   cd "c:\Users\chach\Desktop\HYPAFLORA WEBSITE\hyperflora-sacco"
   npm run build
   ```

2. **Test the production build:**
   ```bash
   npm start
   ```
   Visit http://localhost:3000 to ensure it works.

### Step 2: Create a Production-Ready Package

1. **Create a `.cpanel.yml` file** (optional but helpful):
   ```yaml
   ---
   deployment:
     tasks:
       - export DEPLOYPATH=/home/username/hyperflora-sacco
       - /bin/cp -R * $DEPLOYPATH
   ```

2. **Ensure your `package.json` has the correct scripts:**
   ```json
   {
     "scripts": {
       "dev": "next dev",
       "build": "next build",
       "start": "next start -p 3000",
       "lint": "next lint"
     }
   }
   ```

### Step 3: Upload Files to cPanel

**Option A: Using File Manager**
1. Log in to cPanel
2. Go to **File Manager**
3. Navigate to `public_html` or your domain folder
4. Create a new folder: `hyperflora-sacco`
5. Upload ALL files EXCEPT:
   - `node_modules/` folder
   - `.next/` folder
   - `.git/` folder
6. Upload these files/folders:
   - `app/`
   - `components/`
   - `lib/`
   - `public/`
   - `prisma/`
   - `.env.local`
   - `package.json`
   - `package-lock.json`
   - `next.config.js`
   - `tailwind.config.ts`
   - `tsconfig.json`
   - All other config files

**Option B: Using FTP/SFTP (Faster)**
1. Use FileZilla or WinSCP
2. Connect to your hosting via FTP/SFTP
3. Upload the entire project folder (except node_modules, .next, .git)

### Step 4: Setup Database on cPanel

1. **Go to cPanel → MySQL Databases**
2. **Create a new database:**
   - Database name: `username_hyperflora` (cPanel adds prefix automatically)
   - Note the full database name

3. **Create a database user:**
   - Username: `username_hyper_user`
   - Password: (use a strong password)
   - Note these credentials

4. **Add user to database:**
   - Select the user and database
   - Grant ALL PRIVILEGES

5. **Note your MySQL hostname:**
   - Usually `localhost` or `127.0.0.1`
   - Check cPanel → "Remote MySQL" for details

### Step 5: Setup Node.js App in cPanel

1. **Go to cPanel → Setup Node.js App**

2. **Click "Create Application"**

3. **Fill in the details:**
   ```
   Node.js Version: 18.x or higher (latest available)
   Application Mode: Production
   Application Root: hyperflora-sacco
   Application URL: yourdomain.com (or subdomain)
   Application Startup File: server.js (we'll create this)
   ```

4. **Click "Create"**

### Step 6: Create Server File

Since Next.js uses its own server, create a custom `server.js` file:

1. In File Manager, go to your `hyperflora-sacco` folder
2. Create a new file named `server.js`
3. Add this content:

```javascript
const { createServer } = require('http')
const { parse } = require('url')
const next = require('next')

const dev = process.env.NODE_ENV !== 'production'
const hostname = 'localhost'
const port = process.env.PORT || 3000

const app = next({ dev, hostname, port })
const handle = app.getRequestHandler()

app.prepare().then(() => {
  createServer(async (req, res) => {
    try {
      const parsedUrl = parse(req.url, true)
      await handle(req, res, parsedUrl)
    } catch (err) {
      console.error('Error occurred handling', req.url, err)
      res.statusCode = 500
      res.end('internal server error')
    }
  })
    .once('error', (err) => {
      console.error(err)
      process.exit(1)
    })
    .listen(port, () => {
      console.log(`> Ready on http://${hostname}:${port}`)
    })
})
```

### Step 7: Update Environment Variables

1. In cPanel Node.js App settings, click "Environment Variables"
2. Add these variables:

   ```
   DATABASE_URL=mysql://username_hyper_user:your_password@localhost:3306/username_hyperflora
   NODE_ENV=production
   NEXT_PUBLIC_SITE_URL=https://yourdomain.com
   NEXT_PUBLIC_SACCO_PHONE=+254757701852
   NEXT_PUBLIC_SACCO_EMAIL=hyperflorasacco@gmail.com
   NEXT_PUBLIC_SASRA_REG=CS/NO 12760
   ```

3. **Or** update `.env.local` file via File Manager with production values

### Step 8: Install Dependencies and Build

1. **In cPanel Node.js App, click "Run NPM Install"**
   - This installs all dependencies from package.json

2. **Or via Terminal (SSH):**
   ```bash
   cd /home/username/hyperflora-sacco
   npm install
   npm run build
   ```

### Step 9: Setup Database Schema

**Via cPanel Terminal or SSH:**

1. Generate Prisma Client:
   ```bash
   cd /home/username/hyperflora-sacco
   npx prisma generate
   ```

2. Push database schema:
   ```bash
   npx prisma db push
   ```

3. Seed the database:
   ```bash
   npx prisma db seed
   ```

### Step 10: Start the Application

1. **In cPanel Node.js App, click "Start Application"**
2. Wait for status to show "Running"
3. Visit your domain to see the website live!

---

## 🎯 Method 2: Alternative - Static Export (Simpler but Limited)

If Node.js App setup is complicated, you can use Next.js Static Export:

### Step 1: Modify next.config.js

Add this to `next.config.js`:

```javascript
/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  images: {
    unoptimized: true,
  },
}

module.exports = nextConfig
```

### Step 2: Build Static Files

```bash
npm run build
```

This creates an `out/` folder with static HTML files.

### Step 3: Upload to cPanel

1. Upload everything from the `out/` folder to `public_html/`
2. Your site will work immediately!

**⚠️ Limitations:**
- No API routes (contact forms won't work)
- No database features (news, testimonials from DB)
- No server-side rendering

---

## 🔧 Troubleshooting

### Issue: "Application Failed to Start"

**Solution:**
1. Check error logs in cPanel Node.js App
2. Verify Node.js version is 18.x or higher
3. Ensure all dependencies installed: `npm install`
4. Check `.env.local` has correct database credentials

### Issue: "Cannot connect to database"

**Solution:**
1. Verify database credentials in `.env.local`
2. Check database user has ALL PRIVILEGES
3. Try connecting via phpMyAdmin first
4. Use `localhost` or `127.0.0.1` as database host

### Issue: "502 Bad Gateway"

**Solution:**
1. Restart Node.js app in cPanel
2. Check application logs for errors
3. Increase memory limit in cPanel settings
4. Verify port is not in use by another app

### Issue: "Images not loading"

**Solution:**
1. Verify `public/` folder uploaded correctly
2. Check file permissions (755 for folders, 644 for files)
3. Ensure image paths are correct (case-sensitive on Linux)

### Issue: "Styles not applied"

**Solution:**
1. Clear browser cache
2. Check if CSS files generated during build
3. Verify `_next/` folder exists and has content
4. Restart application

---

## 📊 Performance Optimization

### 1. Enable Gzip Compression

Add to `.htaccess` in public_html:

```apache
<IfModule mod_deflate.c>
  AddOutputFilterByType DEFLATE text/html text/plain text/xml text/css text/javascript application/javascript
</IfModule>
```

### 2. Enable Browser Caching

```apache
<IfModule mod_expires.c>
  ExpiresActive On
  ExpiresByType image/jpg "access plus 1 year"
  ExpiresByType image/jpeg "access plus 1 year"
  ExpiresByType image/gif "access plus 1 year"
  ExpiresByType image/png "access plus 1 year"
  ExpiresByType text/css "access plus 1 month"
  ExpiresByType application/javascript "access plus 1 month"
</IfModule>
```

### 3. Setup SSL Certificate

1. Go to cPanel → SSL/TLS Status
2. Click "Run AutoSSL" for your domain
3. Wait for certificate installation
4. Enable HTTPS redirect in `.htaccess`

---

## 🔐 Security Checklist

- ✅ Change default database passwords
- ✅ Enable SSL/HTTPS
- ✅ Set proper file permissions (755/644)
- ✅ Keep `.env.local` secure (don't expose)
- ✅ Regular backups via cPanel
- ✅ Update Node.js and dependencies regularly
- ✅ Monitor error logs

---

## 📞 Support

If you encounter issues:

1. **Check cPanel logs**: Node.js App → View Logs
2. **Check application logs**: `~/hyperflora-sacco/logs/`
3. **Contact hosting support** for cPanel-specific issues
4. **Check Next.js documentation**: https://nextjs.org/docs/deployment

---

## 🎉 Congratulations!

Your Hyperflora SACCO website should now be live! 🚀

**Post-Deployment:**
- Test all pages and features
- Verify database connections
- Check contact forms work
- Test on mobile devices
- Setup Google Analytics (optional)
- Submit sitemap to Google Search Console

---

## 📝 Quick Deployment Checklist

```
□ Build project locally (npm run build)
□ Create production database on cPanel
□ Upload project files via FTP/File Manager
□ Setup Node.js App in cPanel
□ Create server.js file
□ Configure environment variables
□ Install dependencies (npm install)
□ Setup database schema (prisma db push)
□ Seed database (prisma db seed)
□ Start application
□ Test website thoroughly
□ Enable SSL certificate
□ Setup backups
```

---

**Need Help?** Contact your hosting provider's support team for cPanel-specific assistance!
