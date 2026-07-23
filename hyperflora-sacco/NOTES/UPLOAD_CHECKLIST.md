# 📦 COMPLETE UPLOAD CHECKLIST

## ✅ FOLDERS TO UPLOAD (10 folders)

```
□ app/                          (Your Next.js pages and API routes)
□ components/                   (UI components)
□ lib/                         (Utility functions and database)
□ public/                      (Images, favicon, logo)
□ prisma/                      (Database schema and seed)
□ .kiro/                       (Kiro config - if exists)
```

---

## ✅ ROOT FILES TO UPLOAD (Required - 15 files)

### Core Configuration Files:
```
□ package.json                 ⭐ MUST HAVE - Dependencies list
□ package-lock.json            ⭐ MUST HAVE - Lock dependencies versions
□ next.config.js               ⭐ MUST HAVE - Next.js configuration
□ tsconfig.json                ⭐ MUST HAVE - TypeScript configuration
□ tailwind.config.ts           ⭐ MUST HAVE - Tailwind CSS config
□ postcss.config.mjs           ⭐ MUST HAVE - PostCSS config
□ server.js                    ⭐ MUST HAVE - Custom server for cPanel
□ .env.local                   ⭐ MUST HAVE - Environment variables
```

### Additional Configuration Files:
```
□ next-env.d.ts               (TypeScript types for Next.js)
□ eslint.config.mjs           (ESLint configuration)
□ middleware.ts               (Next.js middleware)
□ components.json             (shadcn/ui config)
□ .gitignore                  (Git ignore rules - optional)
□ .htaccess                   (Apache config - place in public_html root)
```

### Documentation Files (Optional but Recommended):
```
□ README.md                   (Project documentation)
□ DEPLOYMENT_GUIDE.md         (Deployment instructions)
□ QUICK_START.md              (Quick start guide)
□ PROJECT_SETUP_GUIDE.md      (Setup guide)
```

---

## ❌ DO NOT UPLOAD (Folders to SKIP)

```
❌ node_modules/              (Too large - will install via npm on server)
❌ .next/                     (Build output - will generate on server)
❌ .git/                      (Git repository - not needed)
❌ .vscode/                   (VS Code settings - not needed)
```

---

## 📁 COMPLETE FOLDER STRUCTURE TO UPLOAD

```
hyperflora-sacco/
│
├── app/                                    ✅ UPLOAD
│   ├── (public)/
│   │   ├── about/
│   │   │   └── page.tsx
│   │   ├── careers/
│   │   │   └── page.tsx
│   │   ├── contact/
│   │   │   └── page.tsx
│   │   ├── faqs/
│   │   │   └── page.tsx
│   │   ├── leadership/
│   │   │   └── page.tsx
│   │   ├── loans/
│   │   │   └── page.tsx
│   │   ├── membership/
│   │   │   └── page.tsx
│   │   ├── news/
│   │   │   ├── [slug]/
│   │   │   │   └── page.tsx
│   │   │   └── page.tsx
│   │   ├── privacy/
│   │   │   └── page.tsx
│   │   ├── savings/
│   │   │   └── page.tsx
│   │   ├── services/
│   │   │   └── page.tsx
│   │   ├── testimonials/
│   │   │   └── page.tsx
│   │   ├── layout.tsx
│   │   └── page.tsx
│   │
│   ├── api/                               ✅ UPLOAD
│   │   ├── contact/
│   │   │   └── route.ts
│   │   ├── membership-inquiry/
│   │   │   └── route.ts
│   │   └── update-news/
│   │       └── route.ts
│   │
│   ├── globals.css                        ✅ UPLOAD
│   ├── layout.tsx                         ✅ UPLOAD
│   └── favicon.ico                        ✅ UPLOAD
│
├── components/                             ✅ UPLOAD
│   ├── layout/
│   │   ├── Footer.tsx
│   │   └── Navbar.tsx
│   ├── sections/
│   │   └── LoanCalculator.tsx
│   └── ui/
│       ├── accordion.tsx
│       ├── button.tsx
│       ├── input.tsx
│       ├── label.tsx
│       ├── tabs.tsx
│       └── textarea.tsx
│
├── lib/                                    ✅ UPLOAD
│   ├── db.ts
│   ├── security.ts
│   ├── utils.ts
│   └── validators.ts
│
├── public/                                 ✅ UPLOAD
│   ├── images/
│   │   └── about-us-bg.png
│   ├── logo.png
│   ├── logo-white.png
│   └── (all other images)
│
├── prisma/                                 ✅ UPLOAD
│   ├── schema.prisma
│   └── seed.ts
│
├── .htaccess                              ✅ UPLOAD (to public_html root)
├── .env.local                             ✅ UPLOAD (with production values)
├── components.json                        ✅ UPLOAD
├── eslint.config.mjs                      ✅ UPLOAD
├── middleware.ts                          ✅ UPLOAD
├── next.config.js                         ✅ UPLOAD
├── next-env.d.ts                          ✅ UPLOAD
├── package.json                           ✅ UPLOAD
├── package-lock.json                      ✅ UPLOAD
├── postcss.config.mjs                     ✅ UPLOAD
├── server.js                              ✅ UPLOAD
├── tailwind.config.ts                     ✅ UPLOAD
├── tsconfig.json                          ✅ UPLOAD
├── README.md                              ✅ UPLOAD (optional)
├── DEPLOYMENT_GUIDE.md                    ✅ UPLOAD (optional)
├── QUICK_START.md                         ✅ UPLOAD (optional)
└── PROJECT_SETUP_GUIDE.md                 ✅ UPLOAD (optional)
│
├── node_modules/                          ❌ DO NOT UPLOAD
├── .next/                                 ❌ DO NOT UPLOAD
├── .git/                                  ❌ DO NOT UPLOAD
└── .vscode/                               ❌ DO NOT UPLOAD
```

---

## 🎯 STEP-BY-STEP UPLOAD GUIDE

### Method 1: File Manager (Easier)

1. **Login to cPanel**
2. **Go to File Manager**
3. **Navigate to `public_html`**
4. **Create a new folder: `hyperflora-sacco`**
5. **Enter the folder**
6. **Upload folders one by one:**
   - Click "Upload" button
   - Select entire `app/` folder → Upload
   - Select entire `components/` folder → Upload
   - Select entire `lib/` folder → Upload
   - Select entire `public/` folder → Upload
   - Select entire `prisma/` folder → Upload

7. **Upload root files:**
   - Select all files from checklist above
   - Upload them to the `hyperflora-sacco` folder

8. **Upload `.htaccess` to public_html root** (not in hyperflora-sacco)

### Method 2: FTP/SFTP (Faster - Recommended)

1. **Download FileZilla** (free FTP client)
2. **Connect to your hosting:**
   - Host: `ftp.yourdomain.com` or your server IP
   - Username: Your cPanel username
   - Password: Your cPanel password
   - Port: 21 (FTP) or 22 (SFTP)

3. **Navigate to `public_html`**
4. **Create folder: `hyperflora-sacco`**
5. **Drag and drop entire project**
   - EXCEPT: `node_modules`, `.next`, `.git`, `.vscode`

6. **FileZilla will upload everything automatically!**

---

## 📋 PRE-UPLOAD PREPARATION

### 1. Update .env.local with Production Values

Open `.env.local` and update:

```env
DATABASE_URL="mysql://YOUR_CPANEL_DB_USER:YOUR_PASSWORD@localhost:3306/YOUR_DATABASE"
NODE_ENV="production"
NEXT_PUBLIC_SITE_URL="https://yourdomain.com"
NEXT_PUBLIC_SACCO_PHONE="+254757701852"
NEXT_PUBLIC_SACCO_EMAIL="hyperflorasacco@gmail.com"
NEXT_PUBLIC_SASRA_REG="CS/NO 12760"
```

### 2. Verify server.js Exists

Make sure `server.js` file exists in your project root.

### 3. Check package.json has correct scripts:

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

---

## ✅ FINAL CHECKLIST

Before uploading, verify:

```
□ All folders listed above are ready
□ All root files listed above are ready
□ .env.local has production database credentials
□ server.js exists
□ .htaccess exists
□ node_modules/ is NOT included
□ .next/ is NOT included
□ .git/ is NOT included
```

---

## 📊 TOTAL FILES TO UPLOAD

- **Folders:** 6 main folders (app, components, lib, public, prisma, .kiro)
- **Root Files:** ~15 files
- **Total Size:** Approximately 5-10 MB (without node_modules)
- **Upload Time:** 2-5 minutes (depending on connection)

---

## 🚀 AFTER UPLOADING

1. ✅ Setup Node.js App in cPanel
2. ✅ Install dependencies (`npm install`)
3. ✅ Setup database (`npx prisma db push`)
4. ✅ Seed database (`npx prisma db seed`)
5. ✅ Start application
6. ✅ Visit your website!

---

## 💡 PRO TIP: Create a ZIP File (Fastest Method!)

1. **On your computer:**
   ```
   - Create a ZIP file of your project
   - Name it: hyperflora-sacco.zip
   - EXCLUDE: node_modules, .next, .git folders
   ```

2. **In cPanel:**
   ```
   - Upload the ZIP file to public_html
   - Right-click → Extract
   - Delete the ZIP file after extraction
   ```

This is THE FASTEST way to upload everything at once!

---

## 🆘 TROUBLESHOOTING

**Issue: Upload fails or times out**
- Try uploading folders one at a time
- Use FTP instead of File Manager
- Compress large folders before uploading

**Issue: Missing files after upload**
- Check file permissions (755 for folders, 644 for files)
- Verify hidden files uploaded (.env.local, .htaccess)
- Re-upload missing files individually

---

**Ready to Upload? Follow this checklist and your website will be live soon! 🚀**

**Need help?** Refer to `QUICK_START.md` or `DEPLOYMENT_GUIDE.md`
