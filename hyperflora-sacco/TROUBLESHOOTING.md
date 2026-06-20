# 🔧 Troubleshooting Guide - Hyperflora SACCO Website

## 🚨 Common Issues & Solutions

---

### Issue 1: "Missing script: db:studio"

**Problem:** Running `npm run db:studio` from wrong directory

**Solution:**
```bash
# WRONG - You're in parent folder
cd "c:\Users\chach\Desktop\HYPAFLORA WEBSITE"
npm run db:studio  # ❌ Will fail

# RIGHT - Navigate to project folder first
cd "c:\Users\chach\Desktop\HYPAFLORA WEBSITE\hyperflora-sacco"
npm run db:studio  # ✅ Works!
```

**Quick Fix:** Double-click `open-database.bat` in the hyperflora-sacco folder

---

### Issue 2: Seeing Default Next.js Template Page

**Problem:** Browser shows "To get started, edit the page.tsx file" instead of Hyperflora homepage

**Cause:** The original Next.js template file was interfering

**Solution:** ✅ ALREADY FIXED! 
- I deleted the template `app/page.tsx` file
- Server has been restarted
- **Action:** Refresh your browser at http://localhost:3000

**What you should see now:**
- Forest green hero section
- "Rooted in the Fields. Growing Your Future." headline
- Gold "Become a Member" button
- SACCO logo in navbar

---

### Issue 3: Server Not Running

**Symptoms:**
- "This site can't be reached" in browser
- "Connection refused" error

**Solution:**
```bash
# Check if server is running
# Look for "Local: http://localhost:3000" message

# If not running, start it:
cd "c:\Users\chach\Desktop\HYPAFLORA WEBSITE\hyperflora-sacco"
npm run dev
```

---

### Issue 4: Port 3000 Already in Use

**Error:** `Port 3000 is already in use`

**Solution Option 1 - Find and kill process:**
```bash
# Find what's using port 3000
netstat -ano | findstr :3000

# Kill the process (replace <PID> with actual number)
taskkill /PID <PID> /F

# Then start server
npm run dev
```

**Solution Option 2 - Use different port:**
```bash
npm run dev -- -p 3001
# Then open: http://localhost:3001
```

---

### Issue 5: Database Connection Error

**Error:** `Can't reach database server` or `Authentication failed`

**Solutions:**

**Check 1: MySQL is running**
```bash
# Test connection
mysql -u root -p
# Enter password: Muhiri254
# If it works, type: EXIT;
```

**Check 2: Database exists**
```bash
mysql -u root -pMuhiri254 -e "SHOW DATABASES;"
# Should see "hyperflora_sacco" in the list
```

**Check 3: Password is correct in .env.local**
```env
# Open: hyperflora-sacco\.env.local
# Verify this line:
DATABASE_URL="mysql://root:Muhiri254@localhost:3306/hyperflora_sacco"
```

**Check 4: Reset database if needed**
```bash
cd "c:\Users\chach\Desktop\HYPAFLORA WEBSITE\hyperflora-sacco"
.\init-database.bat
```

---

### Issue 6: Forms Not Submitting

**Symptoms:**
- Click submit, nothing happens
- No success/error message

**Solutions:**

**Step 1: Check console for errors**
- Open browser dev tools (F12)
- Click Console tab
- Look for red error messages

**Step 2: Verify database connection**
```bash
cd "c:\Users\chach\Desktop\HYPAFLORA WEBSITE\hyperflora-sacco"
npx prisma generate
npx prisma db push
```

**Step 3: Check server logs**
- Look at terminal where `npm run dev` is running
- Should see API requests: `POST /api/contact` or `POST /api/membership-inquiry`

---

### Issue 7: Pages Are Blank/White Screen

**Causes:**
- JavaScript error
- CSS not loading
- Component error

**Solutions:**

**Step 1: Check browser console (F12)**
- Look for errors in Console tab

**Step 2: Hard refresh**
- Windows/Linux: `Ctrl + Shift + R`
- Mac: `Cmd + Shift + R`

**Step 3: Clear cache and restart**
```bash
# Stop server (Ctrl+C)
# Delete .next folder
rmdir /s /q .next
# Restart
npm run dev
```

---

### Issue 8: Styles Look Wrong

**Problem:** Colors not showing, layout broken

**Solutions:**

**Option 1: Hard refresh browser**
- `Ctrl + Shift + R` (Windows)
- `Cmd + Shift + R` (Mac)

**Option 2: Rebuild**
```bash
# Stop server (Ctrl+C)
npm run build
npm run dev
```

**Option 3: Check globals.css loaded**
- Open browser dev tools (F12)
- Go to Sources tab
- Look for `globals.css` in file list

---

### Issue 9: Images/Logo Not Showing

**Problem:** Logo or images showing broken icon

**Solutions:**

**Check 1: Logo file exists**
```
c:\Users\chach\Desktop\HYPAFLORA WEBSITE\hyperflora-sacco\public\logo.png
```

**Check 2: Restart server**
```bash
# Stop (Ctrl+C) and restart
npm run dev
```

**Check 3: Check image path**
- Logo should be at `/logo.png` in code
- File should be in `public/logo.png`

---

### Issue 10: TypeScript Errors

**Error:** Build fails with TypeScript errors

**Solution:**
```bash
cd "c:\Users\chach\Desktop\HYPAFLORA WEBSITE\hyperflora-sacco"
npm run build
# Read error messages
# Most common: import errors or type mismatches
```

---

## 🎯 Quick Diagnostic Checklist

Run through these checks:

- [ ] **Directory:** Am I in `hyperflora-sacco` folder?
  ```bash
  cd "c:\Users\chach\Desktop\HYPAFLORA WEBSITE\hyperflora-sacco"
  ```

- [ ] **MySQL:** Is database server running?
  ```bash
  mysql -u root -pMuhiri254 -e "SELECT 1"
  ```

- [ ] **Server:** Is dev server running?
  ```bash
  # Should see: ▲ Next.js 16.2.9
  # Local: http://localhost:3000
  ```

- [ ] **Database:** Does database exist?
  ```bash
  mysql -u root -pMuhiri254 -e "USE hyperflora_sacco; SHOW TABLES;"
  ```

- [ ] **Prisma:** Is client generated?
  ```bash
  npx prisma generate
  ```

- [ ] **Browser:** Tried hard refresh?
  - Press: `Ctrl + Shift + R`

---

## 🆘 Nuclear Option - Complete Reset

If nothing works, start fresh:

```bash
# 1. Stop everything
# Press Ctrl+C in all terminals

# 2. Navigate to project
cd "c:\Users\chach\Desktop\HYPAFLORA WEBSITE\hyperflora-sacco"

# 3. Clean build files
rmdir /s /q .next
rmdir /s /q node_modules

# 4. Reinstall dependencies
npm install

# 5. Reset database
.\init-database.bat

# 6. Start server
npm run dev

# 7. Open browser
# Go to: http://localhost:3000
```

---

## 📞 Still Having Issues?

### Check These Files:

1. **.env.local** - Database password correct?
2. **package.json** - Scripts section has all commands?
3. **prisma/schema.prisma** - Database schema exists?
4. **app/(public)/page.tsx** - Homepage file exists?

### Get System Info:

```bash
# Node version
node --version
# Should be: v18 or higher

# npm version
npm --version
# Should be: 8 or higher

# MySQL version
mysql --version
# Should be: 8.0 or higher

# Check if Prisma installed
npx prisma --version
```

### Common Error Messages:

**"Cannot find module '@prisma/client'"**
```bash
npx prisma generate
```

**"Error: P1001 Can't reach database server"**
- Start MySQL service
- Check password in .env.local

**"Error: P3009 Failed to migrate"**
```bash
npx prisma db push --force-reset
npm run db:seed
```

---

## ✅ Verification Steps

After fixing issues, verify everything works:

### 1. Server Running
```
✅ Terminal shows: "Ready at http://localhost:3000"
✅ No error messages in terminal
```

### 2. Homepage Loads
```
✅ Browser shows Hyperflora hero section
✅ Green background with gold buttons
✅ Logo in navbar
```

### 3. Navigation Works
```
✅ Click menu items, pages load
✅ Mobile menu works (resize to <768px)
```

### 4. Forms Work
```
✅ Submit contact form → success message
✅ Submit membership form → success message
```

### 5. Database Connected
```
✅ Double-click open-database.bat
✅ Prisma Studio opens at http://localhost:5555
✅ See tables: LoanProduct, FAQ, NewsPost, etc.
```

---

## 🎓 Understanding the Project Structure

**If server seems fine but page wrong:**

```
hyperflora-sacco/
├── app/
│   ├── (public)/        ← Your pages are HERE
│   │   └── page.tsx     ← This is the REAL homepage
│   └── page.tsx         ← This was DELETED (was template)
```

**The route group `(public)` means:**
- Files inside serve at root URL
- `app/(public)/page.tsx` → http://localhost:3000
- `app/(public)/about/page.tsx` → http://localhost:3000/about

---

## 🚀 Success Indicators

**You'll know everything is working when:**

1. **Terminal shows:**
   ```
   ▲ Next.js 16.2.9 (Turbopack)
   - Local:         http://localhost:3000
   ✓ Ready in 785ms
   ```

2. **Browser shows:**
   - Forest green hero section
   - "Rooted in the Fields. Growing Your Future."
   - Working loan calculator
   - Animated stats bar

3. **Forms work:**
   - Submit → Success message appears
   - Check Prisma Studio → Submission saved

4. **No console errors:**
   - Open F12 → Console tab → No red errors

---

## 📝 Quick Command Reference

**Always run from correct directory:**
```bash
cd "c:\Users\chach\Desktop\HYPAFLORA WEBSITE\hyperflora-sacco"
```

**Then run:**
```bash
npm run dev              # Start server
npm run db:studio        # Open database GUI
npm run build            # Test production build
npx prisma db push       # Sync database schema
npm run db:seed          # Seed initial data
```

**Or use batch files:**
```bash
.\init-database.bat      # Reset database
.\open-database.bat      # Open Prisma Studio
```

---

## 🎯 Next Steps After Fixing

Once everything works:

1. **Explore all 12 pages** - Make sure each loads correctly
2. **Test forms** - Submit contact and membership forms
3. **Check mobile** - Resize browser to test responsive design
4. **View database** - Open Prisma Studio to see data
5. **Read documentation** - Check GETTING_STARTED.md for features

---

**Need More Help?**

Check these documentation files:
- **QUICK_REFERENCE.md** - Fast commands
- **GETTING_STARTED.md** - Complete guide
- **FINAL_SUMMARY.md** - Full overview

---

*Last Updated: June 11, 2026*
*Project: Hyperflora SACCO Website*
