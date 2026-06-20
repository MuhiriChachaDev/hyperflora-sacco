# 🚀 How to Start Your Hyperflora SACCO Website

## ✨ Three Easy Ways to Start Your Website

---

## 🎯 Method 1: One-Click Start (EASIEST!)

### Just Double-Click This File:
```
📁 hyperflora-sacco folder
   └─ START_WEBSITE.bat  ← Double-click this!
```

**What happens:**
1. Terminal window opens
2. Server starts automatically  
3. Wait for "Ready" message
4. Open browser → http://localhost:3000
5. Done! 🎉

**To Stop:**
- Close the terminal window
- Or press `Ctrl + C` in the terminal

---

## 🎯 Method 2: Command Line (QUICK)

### Step-by-Step:

**1. Open Terminal**
- Press `Windows Key + R`
- Type: `cmd` (or `powershell`)
- Press Enter

**2. Navigate to Project**
```bash
cd "c:\Users\chach\Desktop\HYPAFLORA WEBSITE\hyperflora-sacco"
```

**3. Start Server**
```bash
npm run dev
```

**4. Open Browser**
- Go to: http://localhost:3000

**To Stop:**
- Press `Ctrl + C` in terminal

---

## 🎯 Method 3: With Ngrok (FOR SHARING)

### When you want to share with others:

**Terminal 1: Start Website**
```bash
cd "c:\Users\chach\Desktop\HYPAFLORA WEBSITE\hyperflora-sacco"
npm run dev
```
Wait for "Ready" message

**Terminal 2: Start Ngrok**
```bash
ngrok http 3000
```

**Share the ngrok URL:**
```
https://your-url.ngrok-free.dev
```

**Note:** If ngrok URL changes, update `next.config.js` and restart server.

---

## ✅ Success Indicators

### You'll know it's working when:

**In Terminal:**
```
▲ Next.js 16.2.9 (Turbopack)
- Local:         http://localhost:3000
- Network:       http://172.31.112.1:3000
✓ Ready in 785ms
```

**In Browser (http://localhost:3000):**
- ✅ Forest green hero section
- ✅ "Rooted in the Fields. Growing Your Future."
- ✅ Gold "Become a Member" button
- ✅ Loan calculator when you scroll down
- ✅ All menu links work

---

## 🛑 How to Stop Your Website

### Method 1: Close Terminal
- Just close the terminal window
- Server stops automatically

### Method 2: Keyboard Shortcut
- Click in terminal window
- Press: `Ctrl + C`
- Server stops

### Method 3: Task Manager (if stuck)
- Press `Ctrl + Shift + Esc`
- Find "Node.js" process
- Click "End Task"

---

## 📋 Daily Workflow

### Every Time You Want to Work:

**Morning Start:**
1. Double-click `START_WEBSITE.bat`
2. Wait for "Ready"
3. Open http://localhost:3000
4. Start working!

**During Work:**
- Make changes to code
- Browser auto-refreshes
- See changes instantly

**End of Day:**
- Press `Ctrl + C` to stop
- Or just close terminal

---

## 🔧 Troubleshooting Quick Fixes

### "Port 3000 is already in use"

**Option 1: Find and kill the process**
```bash
netstat -ano | findstr :3000
taskkill /PID <NUMBER> /F
```

**Option 2: Use different port**
```bash
npm run dev -- -p 3001
# Then open: http://localhost:3001
```

### "Command not found: npm"

**Solution:** Node.js not installed or not in PATH
```bash
# Check Node.js is installed:
node --version

# If not found, reinstall Node.js from:
# https://nodejs.org
```

### "Error: Cannot find module"

**Solution:** Dependencies not installed
```bash
cd "c:\Users\chach\Desktop\HYPAFLORA WEBSITE\hyperflora-sacco"
npm install
npm run dev
```

### "Database connection error"

**Solution:** Start MySQL first
```bash
# Check MySQL is running
mysql -u root -pMuhiri254 -e "SELECT 1"

# If fails, start MySQL service
```

---

## 📱 Access from Other Devices

### On Same Network:

**From Your Phone/Tablet:**
1. Make sure device is on same WiFi
2. Find your computer's IP (already shown in terminal)
3. Open browser on device
4. Go to: http://172.31.112.1:3000

**From Another Computer:**
- Use same network URL: http://172.31.112.1:3000

### From Internet (Ngrok):
1. Start ngrok: `ngrok http 3000`
2. Share the ngrok URL
3. Anyone can access it

---

## 🎯 Common Scenarios

### Scenario 1: "I just want to preview the site"
```bash
# Double-click: START_WEBSITE.bat
# Wait for Ready
# Open: http://localhost:3000
```

### Scenario 2: "I want to show it to my team"
```bash
# Terminal 1:
npm run dev

# Terminal 2:
ngrok http 3000

# Share ngrok URL with team
```

### Scenario 3: "I'm making changes"
```bash
# Start once: npm run dev
# Edit files in VSCode or any editor
# Save → Browser auto-refreshes
# See changes instantly
```

### Scenario 4: "Starting work for the day"
```bash
# 1. Double-click START_WEBSITE.bat
# 2. Open http://localhost:3000
# 3. Open your code editor
# 4. Start working
```

---

## 📊 Startup Time

**Normal startup:** 3-8 seconds  
**First time (cold start):** 10-15 seconds  
**After code changes:** Auto-refresh (1-2 seconds)

If it takes longer:
- Check MySQL is running
- Close other applications
- Restart computer if very slow

---

## 🔄 Auto-Start on Computer Boot (Optional)

If you want the website to start automatically when you turn on your computer:

### Windows Task Scheduler Method:

**1. Create Task:**
- Press `Windows + R`
- Type: `taskschd.msc`
- Press Enter

**2. Create Basic Task:**
- Click "Create Basic Task"
- Name: "Hyperflora SACCO Website"
- Trigger: "When I log on"
- Action: "Start a program"
- Program: `c:\Users\chach\Desktop\HYPAFLORA WEBSITE\hyperflora-sacco\START_WEBSITE.bat`

**3. Finish**
Now website starts automatically on login!

---

## 📚 Useful Commands Reference

### Basic Commands:
```bash
# Start website
npm run dev

# View database
npm run db:studio

# Build for production
npm run build

# Run production build
npm start

# Check for errors
npm run lint
```

### Database Commands:
```bash
# Generate Prisma client
npx prisma generate

# Sync database schema
npx prisma db push

# Seed initial data
npm run db:seed

# Reset database
.\init-database.bat
```

---

## 🎓 Understanding the Startup Process

### What Happens When You Run `npm run dev`:

**1. Checks dependencies** (node_modules)  
**2. Compiles TypeScript** → JavaScript  
**3. Processes CSS** (TailwindCSS)  
**4. Starts Next.js server** (Port 3000)  
**5. Connects to database** (MySQL)  
**6. Shows "Ready" message**  
**7. Watches for file changes** (hot reload)

### What's Running in Background:

- **Next.js Dev Server** - Serves your website
- **Turbopack** - Fast bundler for code
- **Hot Module Reload** - Auto-refresh on changes
- **TypeScript Compiler** - Checks your code
- **Prisma** - Database connection

---

## ✅ Pre-Start Checklist

Before starting, make sure:

- [ ] **MySQL is running** (if using database features)
- [ ] **Port 3000 is free** (not used by another app)
- [ ] **Internet connection** (for Google Fonts, if needed)
- [ ] **Node.js installed** (check: `node --version`)
- [ ] **In correct folder** (hyperflora-sacco)

---

## 🎉 Quick Start Summary

**Absolute Fastest Way:**

1. Go to: `c:\Users\chach\Desktop\HYPAFLORA WEBSITE\hyperflora-sacco`
2. Double-click: `START_WEBSITE.bat`
3. Wait 5 seconds
4. Open browser: http://localhost:3000
5. Enjoy your website! 🚀

**To Stop:**
- Close terminal or press `Ctrl + C`

---

## 📞 Need Help?

**If website won't start:**
1. Check `TROUBLESHOOTING.md`
2. Verify MySQL is running
3. Make sure you're in correct folder
4. Try: `npm install` then `npm run dev`

**For other issues:**
- See `QUICK_REFERENCE.md` - Fast commands
- See `GETTING_STARTED.md` - Complete guide
- See `FINAL_SUMMARY.md` - Full documentation

---

**You're all set!** Starting your website is now as easy as double-clicking a file! 🎯

---

*Last Updated: June 11, 2026*  
*Hyperflora SACCO Website - Startup Guide*
