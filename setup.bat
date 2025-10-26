@echo off
echo Setting up Dashboard Clone Project...
echo.

echo Checking if Node.js is installed...
node --version >nul 2>&1
if %errorlevel% neq 0 (
    echo Node.js is not installed. Please install Node.js from https://nodejs.org/
    echo After installing Node.js, run this script again.
    pause
    exit /b 1
)

echo Node.js is installed. Checking npm...
npm --version >nul 2>&1
if %errorlevel% neq 0 (
    echo npm is not available. Please reinstall Node.js.
    pause
    exit /b 1
)

echo Installing dependencies...
npm install

if %errorlevel% equ 0 (
    echo.
    echo Setup completed successfully!
    echo.
    echo To start the development server, run:
    echo   npm start
    echo.
    echo The application will open at http://localhost:3000
    echo.
) else (
    echo.
    echo Setup failed. Please check the error messages above.
    echo.
)

pause
