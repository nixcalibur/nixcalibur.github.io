@echo off
setlocal
cd /d "%~dp0"

if not exist "node_modules\" (
  echo Installing dependencies...
  call npm install
)

if "%1"=="--prod" (
  echo Building and starting production preview...
  call npm run build
  call npm run preview
  goto :eof
)

echo Starting Astro dev server...
call npm run dev -- --open
