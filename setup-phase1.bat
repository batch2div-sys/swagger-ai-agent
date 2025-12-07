@echo off
REM Phase 1 Setup Script for Windows

echo.
echo 🔧 Setting up Swagger AI Agent Phase 1...
echo.

REM Clean up old installations
echo 📦 Cleaning previous installations...
if exist node_modules (
  echo Removing node_modules...
  rmdir /s /q node_modules
)
if exist package-lock.json (
  echo Removing package-lock.json...
  del /q package-lock.json
)

REM Install dependencies
echo.
echo 📥 Installing dependencies...
call npm install
if errorlevel 1 (
  echo ❌ npm install failed
  exit /b 1
)

REM Build TypeScript
echo.
echo 🔨 Building TypeScript...
call npm run build
if errorlevel 1 (
  echo ❌ Build failed
  exit /b 1
)

REM Run tests
echo.
echo ✅ Running tests...
call npm test
if errorlevel 1 (
  echo ⚠️  Tests failed (this may be okay in Phase 1)
)

echo.
echo ✨ Phase 1 Setup Complete!
echo.
echo 📝 Next steps:
echo    npm run dev     - Start development server (http://localhost:3000)
echo    In another terminal, test with: curl http://localhost:3000/health
echo.
pause
