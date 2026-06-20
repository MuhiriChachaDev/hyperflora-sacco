# 🌿 Hyperflora SACCO Website - Setup & Run Guide

## Prerequisites

Before starting, ensure you have the following installed on your computer:

### Required Software
1. **Node.js** (v18 or higher)
   - Download from: https://nodejs.org/
   - Check version: `node --version`

2. **MySQL Database** (v8.0 or higher)
   - Download from: https://dev.mysql.com/downloads/mysql/
   - Or use XAMPP/WAMP/MAMP
   - Check version: `mysql --version`

3. **Git** (for version control)
   - Download from: https://git-scm.com/
   - Check version: `git --version`

---

## 📂 Step 1: Get the Project Files

### Option A: If you have the project folder
Navigate to the project folder:
```bash
cd "C:\Users\chach\Desktop\HYPAFLORA WEBSITE\hyperflora-sacco"
```

### Option B: If cloning from Git
```bash
git clone <your-repository-url>
cd hyperflora-sacco
```

---

## 📦 Step 2: Install Dependencies

Open your terminal/command prompt in the project folder and run:

```bash
npm install
```

**What this does:** Installs all required packages (Next.js, React, Prisma, etc.)

**Expected time:** 2-5 minutes depending on internet speed

---

## 🗄️ Step 3: Set Up MySQL Database

### Start MySQL Server
- **If using XAMPP:** Start Apache and MySQL from XAMPP Control Panel
- **If using standalone MySQL:** Ensure MySQL service is running

### Create the Database
Open MySQL command line or phpMyAdmin and run:

```sql
CREATE DATABASE IF NOT EXISTS hyperflora_sacco;
```

**Or via command line:**
```bash
mysql -u root -pMuhiri254 -e "CREATE DATABASE IF NOT EXISTS hyperflora_sacco;"
```

---

## 🔑 Step 4: Configure Environment Variables

1. **Check if `.env.local` file exists** in the project root
   - Location: `hyperflora-sacco/.env.local`

2. **If it doesn't exist, create it** with this content:

```env
# Database - MySQL
DATABASE_URL="mysql://root:Muhiri254@localhost:3306/hyperflora_sacco"

# NextAuth
NEXTAUTH_SECRET="your-secret-here-generate-with-openssl-rand-base64-32"
NEXTAUTH_URL="http://localhost:3000"

# Arcjet (sign up at arcjet.com)
ARCJET_KEY="your-arcjet-key-here"

# Resend (sign up at resend.com)
RESEND_API_KEY="your-resend-api-key-here"
RESEND_FROM_EMAIL="hyperflorasacco@gmail.com"

# Africa's Talking (optional - for SMS)
AFRICAS_TALKING_API_KEY="your-africas-talking-api-key"
AFRICAS_TALKING_USERNAME="your-username"

# Site Config
NEXT_PUBLIC_SITE_URL="http://localhost:3000"
NEXT_PUBLIC_SACCO_PHONE="+254757701852"
NEXT_PUBLIC_SASRA_REG="CS/NO 12760"
```

3. **Update DATABASE_URL if needed:**
   - Format: `mysql://USERNAME:PASSWORD@localhost:3306/DATABASE_NAME`
   - Replace `USERNAME`, `PASSWORD` with your MySQL credentials
   - Default is: `mysql://root:Muhiri254@localhost:3306/hyperflora_sacco`

---

## 🏗️ Step 5: Set Up Database Tables

Run these commands **in order**:

### 5.1 Push Database Schema
```bash
npx prisma db push
```

**What this does:** Creates all tables (members, loans, FAQs, news, etc.) in your database

**Expected output:** "Your database is now in sync with your Prisma schema"

### 5.2 Seed Initial Data
```bash
npm run db:seed
```

**What this does:** Adds sample data (loan products, FAQs, news posts, testimonials)

**Expected output:**
```
✓ Loan products seeded
✓ FAQs seeded
✓ News posts seeded
✓ Testimonials seeded
🌿 Seed completed successfully!
```

---

## 🚀 Step 6: Start the Development Server

```bash
npm run dev
```

**What this does:** Starts the Next.js development server

**Expected output:**
```
▲ Next.js 16.2.9 (Turbopack)
- Local:    http://localhost:3000
✓ Ready in 715ms
```

**Note:** If port 3000 is in use, it will automatically use port 3001

---

## 🌐 Step 7: Open the Website

Open your browser and go to:

```
http://localhost:3000
```

**Or if port 3000 was in use:**
```
http://localhost:3001
```

---

## ✅ Verify Everything Works

Check these pages to ensure everything is working:

1. **Homepage** - http://localhost:3000/
2. **About** - http://localhost:3000/about
3. **Services** - http://localhost:3000/services
4. **Contact** - http://localhost:3000/contact
5. **FAQs** - http://localhost:3000/faqs
6. **News** - http://localhost:3000/news

---

## 🛠️ Common Issues & Solutions

### Issue 1: Port Already in Use
**Error:** `Port 3000 is in use`

**Solution:** The server will automatically use port 3001. Just use http://localhost:3001

### Issue 2: Database Connection Error
**Error:** `Database hyperflora_sacco does not exist`

**Solution:**
1. Ensure MySQL is running
2. Create database: `mysql -u root -pMuhiri254 -e "CREATE DATABASE hyperflora_sacco;"`
3. Run: `npx prisma db push`

### Issue 3: Environment Variable Not Found
**Error:** `Environment variable not found: DATABASE_URL`

**Solution:**
1. Check `.env.local` file exists in project root
2. Verify DATABASE_URL is correctly set
3. Restart the server: Press `Ctrl+C` then run `npm run dev` again

### Issue 4: Module Not Found Errors
**Error:** `Cannot find module...`

**Solution:**
1. Delete `node_modules` folder
2. Delete `package-lock.json` file
3. Run: `npm install`
4. Run: `npm run dev`

### Issue 5: Prisma Client Errors
**Error:** `Prisma Client not generated`

**Solution:**
```bash
npx prisma generate
npm run dev
```

---

## 🔄 Restarting the Project

### To Stop the Server
Press: `Ctrl + C` in the terminal

### To Restart the Server
```bash
npm run dev
```

---

## 📊 Additional Commands

### View Database in GUI
```bash
npm run db:studio
```
Opens Prisma Studio at http://localhost:5555 to view/edit database

### Reset Database (Caution: Deletes all data)
```bash
npx prisma db push --force-reset
npm run db:seed
```

### Build for Production
```bash
npm run build
npm start
```

### Check for Errors
```bash
npm run lint
```

---

## 📁 Project Structure

```
hyperflora-sacco/
├── app/                    # All website pages
│   ├── (public)/          # Public pages (About, Services, etc.)
│   ├── api/               # API routes (Contact form, etc.)
│   └── layout.tsx         # Main layout
├── components/            # Reusable components
│   ├── layout/           # Navbar, Footer
│   ├── sections/         # Loan Calculator, etc.
│   └── ui/               # Buttons, Inputs, etc.
├── lib/                   # Utility functions
├── prisma/               # Database schema & seed
├── public/               # Images, logo, static files
├── .env.local            # Environment variables
└── package.json          # Project dependencies
```

---

## 🎨 Key Features

✅ **12 Pages:** Home, About, Services, Membership, Leadership, News, FAQs, Contact, Testimonials, Careers, Privacy
✅ **Dynamic Counting Animations:** Stats count up on scroll
✅ **Interactive Loan Calculator:** Real-time calculations
✅ **Working Forms:** Contact & Membership inquiry forms
✅ **Responsive Design:** Mobile, tablet, desktop optimized
✅ **Purple Theme:** Changed from gold to bloom purple (#7B2D8B)
✅ **Google Maps Integration:** Location on contact page
✅ **Database-Driven Content:** FAQs, News, Testimonials from MySQL

---

## 📞 Support & Configuration

### SACCO Information
- **Name:** Hyperflora Regulated NWDT Society Ltd
- **SASRA Registration:** CS/NO 12760
- **Phone:** +254 757 701 852
- **Email:** hyperflorasacco@gmail.com
- **Office:** 1076-10400 NANYUKI, KARIKI FARM NANYUKI

### Color Scheme
- **Forest Green:** #1A3C2E (Primary)
- **Bloom Purple:** #7B2D8B (Accent/Buttons)
- **Cream:** #F8F5EE (Background)
- **Ink:** #0D1F18 (Text)

---

## 🔐 Security Notes

⚠️ **Never commit `.env.local` to Git**
⚠️ **Change default database password in production**
⚠️ **Generate proper NEXTAUTH_SECRET before deployment**

---

## 🚀 Next Steps

Once the site is running locally:

1. ✅ Test all pages and forms
2. ✅ Verify contact form submissions
3. ✅ Check mobile responsiveness
4. ✅ Review content accuracy
5. 📝 Plan production deployment (Vercel, Netlify, etc.)
6. 🔐 Set up email service (Resend.com)
7. 🛡️ Configure security (Arcjet.com)

---

## 📝 Quick Start Summary

```bash
# 1. Navigate to project
cd "C:\Users\chach\Desktop\HYPAFLORA WEBSITE\hyperflora-sacco"

# 2. Install dependencies
npm install

# 3. Create database
mysql -u root -pMuhiri254 -e "CREATE DATABASE hyperflora_sacco;"

# 4. Set up tables
npx prisma db push

# 5. Add sample data
npm run db:seed

# 6. Start server
npm run dev

# 7. Open browser to http://localhost:3000
```

---

**🌿 Hyperflora Regulated NWDT Society Ltd**  
**Rooted in the Fields. Growing Your Future.**

---

**Last Updated:** June 18, 2026  
**Version:** 1.0.0  
**Status:** Production Ready ✅
