@echo off
echo ====================================
echo Hyperflora SACCO - Database Setup
echo ====================================
echo.

echo Step 1: Checking MySQL connection...
mysql -u root -pMuhiri254 -e "SELECT VERSION();" 2>nul
if %errorlevel% neq 0 (
    echo ERROR: Cannot connect to MySQL.
    echo Please make sure MySQL is running and the password is correct.
    pause
    exit /b 1
)
echo ✓ MySQL connection successful
echo.

echo Step 2: Creating database...
mysql -u root -pMuhiri254 -e "CREATE DATABASE IF NOT EXISTS hyperflora_sacco;"
if %errorlevel% neq 0 (
    echo ERROR: Failed to create database
    pause
    exit /b 1
)
echo ✓ Database created
echo.

echo Step 3: Generating Prisma Client...
call npx prisma generate
if %errorlevel% neq 0 (
    echo ERROR: Failed to generate Prisma Client
    pause
    exit /b 1
)
echo ✓ Prisma Client generated
echo.

echo Step 4: Pushing schema to database...
call npx prisma db push
if %errorlevel% neq 0 (
    echo ERROR: Failed to push schema
    pause
    exit /b 1
)
echo ✓ Schema pushed successfully
echo.

echo Step 5: Seeding database with initial data...
call npm run db:seed
if %errorlevel% neq 0 (
    echo ERROR: Failed to seed database
    pause
    exit /b 1
)
echo ✓ Database seeded successfully
echo.

echo ====================================
echo ✅ DATABASE SETUP COMPLETE!
echo ====================================
echo.
echo You can now run: npm run dev
echo.
pause
