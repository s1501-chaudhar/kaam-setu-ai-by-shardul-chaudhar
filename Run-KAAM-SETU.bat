@echo off
setlocal
powershell.exe -NoLogo -NoProfile -ExecutionPolicy Bypass -File "%~dp0setup.ps1"
set "exitCode=%errorlevel%"
if not "%exitCode%"=="0" (
    echo.
    echo KAAM-SETU could not start or exited with an error.
    pause
)
exit /b %exitCode%
