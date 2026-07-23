# 🚀 QUICK START - Deploy to cPanel in 10 Steps

Follow these steps to get your website live FAST!

## ⚡ Prerequisites
- cPanel account with Node.js support
- MySQL database access
- Domain name

---

## 📋 10-Step Deployment

### Step 1: Build Locally
```bash
cd "c:\Users\chach\Desktop\HYPAFLORA WEBSITE\hyperflora-sacco"
npm run build
```
✅ Make sure build succeeds without errors!

### Step 2: Create Database in cPanel
1. Login to cPanel
2. Go to **MySQL Databases**
3. Create database: `hyperflora_sacco`
4. Create user: `hyperflora_user`
5. Set strong password
6. Add user to database with ALL PRIVILEGES
7. **Write down**: Database name, username, password

### Step 3: Prepare Files for Upload
**DO NOT upload these folders:**
- ❌ `node_modules/`
- ❌ `.next/`
- ❌ `.git/`

**DO upload everything else:**
- ✅ `app/`
- ✅ `components/`
- ✅ `lib/`
- ✅ `public/`
- ✅ `prisma/`
- ✅ `package.json`
- ✅ `server.js`
- ✅ All config files

### Step 4: Upload Files
**Option A - File Manager:**
1. cPanel → File Manager
2. Create folder: `hyperflora-sacco` in `public_html/`
3. Upload all files (except excluded folders)

**Option B - FTP (Faster):**
1. Use FileZilla/WinSCP
2. Connect to your hosting
3. Upload entire project folder

### Step 5: Setup Node.js App
1. cPanel → **Setup Node.js App**
2. Click **Create Application**
3. Fill in:
   ```
   Node.js Version: 18.x (or latest)
   Application Mode: Production
   Application Root: hyperflora-sacco
   Application URL: yourdomain.com
   Application Startup File: server.js
   ```
4. Click **Create**

### Step 6: Configure Environment Variables
In Node.js App settings, add these variables:

```
DATABASE_URL=mysql://your_db_user:your_password@localhost:3306/your_database
NODE_ENV=production
NEXT_PUBLIC_SITE_URL=https://yourdomain.com
NEXT_PUBLIC_SACCO_PHONE=+254757701852
NEXT_PUBLIC_SACCO_EMAIL=hyperflorasacco@gmail.com
```

Replace with YOUR actual database credentials!

### Step 7: Install Dependencies
In cPanel Node.js App:
- Click **"Run NPM Install"**
- Wait for completion (may take 2-5 minutes)

### Step 8: Setup Database
**Open Terminal in cPanel** or use SSH:

```bash
cd ~/hyperflora-sacco
npx prisma generate
npx prisma db push
npx prisma db seed
```

✅ This creates all database tables and adds initial data!

### Step 9: Start Application
In cPanel Node.js App:
- Click **"Start App"** or **"Restart App"**
- Wait for status: **"Running"**

### Step 10: Test Your Website! 🎉
1. Visit your domain
2. Check all pages work
3. Test navigation
4. Verify news shows up
5. Test contact form

---

## 🔥 FASTEST Method (If Setup Node.js App Fails)

### Static Export Method - 3 Steps:

1. **Modify `next.config.js`:**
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

2. **Build static files:**
   ```bash
   npm run build
   ```
   
3. **Upload `out/` folder contents to `public_html/`**

✅ Done! Site is live immediately!

**Note:** Static export has limitations:
- ❌ No contact forms (API routes disabled)
- ❌ No database features (news from DB)
- ✅ But super fast and easy to deploy!

---

## 🆘 Common Issues & Fixes

### "Application Failed to Start"
- Check Node.js version is 18+
- Verify `server.js` file exists
- Check error logs in cPanel

### "Cannot Connect to Database"
- Double-check DATABASE_URL format
- Test database login via phpMyAdmin
- Verify user has ALL PRIVILEGES

### "502 Bad Gateway"
- Restart app in cPanel
- Check memory limits
- View application logs

### "Website Shows 404"
- Verify Application URL matches domain
- Check .htaccess file in public_html
- Ensure app is "Running"

---

## 🎯 Pro Tips

✅ **Always test locally first** - Run `npm run build` and `npm start`  
✅ **Use strong passwords** - For database and production  
✅ **Enable SSL** - cPanel → SSL/TLS Status → AutoSSL  
✅ **Setup backups** - cPanel → Backup Wizard  
✅ **Monitor logs** - Check regularly for errors  

---

## 📞 Need Help?

1. Check **DEPLOYMENT_GUIDE.md** for detailed instructions
2. Contact your hosting provider's support
3. Check cPanel logs for specific errors

---

## ✅ Post-Deployment Checklist

```
□ Website loads successfully
□ All pages are accessible
□ Navigation works correctly
□ News articles display
□ Images load properly
□ Contact information is correct
□ Mobile responsive works
□ SSL certificate active (HTTPS)
□ Database connected
□ No console errors
```

---

**Congratulations! Your Hyperflora SACCO website is now LIVE! 🎉🚀**

**Website:** https://yourdomain.com  
**Admin Panel:** Access via cPanel → Node.js App for management

Remember to:
- 📧 Update DNS if needed (wait 24-48 hours for propagation)
- 🔒 Keep credentials secure
- 📊 Monitor website performance
- 🔄 Regular backups

---

**Questions?** Contact your hosting support or refer to the full **DEPLOYMENT_GUIDE.md**
