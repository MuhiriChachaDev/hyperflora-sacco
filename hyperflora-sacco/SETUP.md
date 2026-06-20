# 🚀 Quick Setup Guide

Follow these steps to get the Hyperflora SACCO website running on your machine.

## Step 1: Database Setup

### Make sure MySQL is running

Check if MySQL is running:
```bash
mysql --version
```

If not installed, download and install from: https://dev.mysql.com/downloads/installer/

### Create the database

Open MySQL command line or MySQL Workbench and run:

```sql
CREATE DATABASE hyperflora_sacco;
```

Or via command line:
```bash
mysql -u root -p
# Enter password: Muhiri254
# Then run: CREATE DATABASE hyperflora_sacco;
# Exit: EXIT;
```

## Step 2: Generate Prisma Client

```bash
npx prisma generate
```

## Step 3: Push Schema to Database

This will create all tables in your database:

```bash
npx prisma db push
```

Expected output: "Your database is now in sync with your schema."

## Step 4: Seed the Database

This populates the database with initial data (loan products, FAQs, news, testimonials):

```bash
npm run db:seed
```

You should see:
- ✓ Loan products seeded
- ✓ FAQs seeded
- ✓ News posts seeded
- ✓ Testimonials seeded

## Step 5: Run the Development Server

```bash
npm run dev
```

Open your browser to: **http://localhost:3000**

## ✅ Verification

You should see:
- Homepage with hero section
- Animated stats bar
- Services cards
- Loan calculator (interactive)
- News section
- Testimonials
- CTA banner

## 🎨 View Database (Optional)

To view your database in a GUI:

```bash
npm run db:studio
```

This opens Prisma Studio at http://localhost:5555

## 🔧 Troubleshooting

### Database Connection Error

If you see "Can't connect to MySQL server":

1. Make sure MySQL is running
2. Check the password in `.env.local` matches your MySQL root password
3. Verify the database name is correct: `hyperflora_sacco`

Update `.env.local` if needed:
```
DATABASE_URL="mysql://root:YOUR_PASSWORD@localhost:3306/hyperflora_sacco"
```

### Port 3000 Already in Use

```bash
# Windows: Find and kill the process
netstat -ano | findstr :3000
taskkill /PID <PID_NUMBER> /F

# Or run on a different port
npm run dev -- -p 3001
```

### Module Not Found Errors

```bash
# Clear node_modules and reinstall
rm -rf node_modules
npm install
```

## 📝 Next Steps

Once the site is running:

1. **Explore the homepage** - All sections are interactive
2. **Test the loan calculator** - Change loan type, amount, and period
3. **Check the database** - Use `npm run db:studio` to see seeded data
4. **Read the README.md** - For full project documentation

## 🔐 Configure Services (Optional for Now)

These are not required for local development but needed for production:

### Arcjet (Security)
1. Sign up at https://arcjet.com
2. Get your API key
3. Add to `.env.local`: `ARCJET_KEY=your-key-here`

### Resend (Email)
1. Sign up at https://resend.com
2. Get your API key
3. Add to `.env.local`: `RESEND_API_KEY=your-key-here`

### NextAuth (Authentication - for member portal)
1. Generate secret: `openssl rand -base64 32`
2. Add to `.env.local`: `NEXTAUTH_SECRET=generated-secret`

---

**You're all set! 🎉**

The Hyperflora SACCO website is now running locally. Start exploring and developing!
