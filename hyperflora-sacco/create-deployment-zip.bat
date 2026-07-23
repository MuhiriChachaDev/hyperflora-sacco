@echo off
echo ========================================
echo Creating Deployment ZIP for cPanel
echo ========================================
echo.

REM Set the output zip filename
set OUTPUT_ZIP=hyperflora-sacco-deployment.zip

REM Check if 7-Zip or WinRAR is installed
where 7z >nul 2>nul
if %ERRORLEVEL% EQU 0 (
    echo Using 7-Zip to create archive...
    
    REM Create ZIP excluding node_modules, .next, .git, .vscode
    7z a -tzip "%OUTPUT_ZIP%" * -xr!node_modules -xr!.git -xr!.git -xr!.vscode
    
    echo.
    echo ========================================
    echo SUCCESS! Deployment ZIP created:
    echo %OUTPUT_ZIP%
    echo ========================================
    echo.
    echo Next steps:
    echo 1. Upload this ZIP file to cPanel File Manager
    echo 2. Navigate to public_html folder
    echo 3. Upload the ZIP file
    echo 4. Right-click and select "Extract"
    echo 5. Follow QUICK_START.md for setup
    echo.
    pause
    exit /b 0
)

REM If 7-Zip not found, show manual instructions
echo ========================================
echo 7-Zip not found!
echo ========================================
echo.
echo Please create ZIP manually:
echo.
echo 1. Select these folders:
echo    - app/
echo    - components/
echo    - lib/
echo    - public/
echo    - prisma/
echo.
echo 2. And these files:
echo    - package.json
echo    - package-lock.json
echo    - next.config.js
echo    - tsconfig.json
echo    - tailwind.config.ts
echo    - postcss.config.mjs
echo    - server.js
echo    - .env.local
echo    - middleware.ts
echo    - All other config files
echo.
echo 3. Right-click and select "Send to > Compressed (zipped) folder"
echo.
echo 4. Name it: hyperflora-sacco-deployment.zip
echo.
echo DO NOT INCLUDE:
echo    - node_modules/
echo    - .next/
echo    - .git/
echo    - .vscode/
echo.
pause
