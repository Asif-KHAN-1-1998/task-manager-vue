@echo off
setlocal enabledelayedexpansion

if "%1"=="" (
    echo Использование: kill_port.bat [номер_порта]
    exit /b 1
)

set PORT=%1
echo Убиваем процесс, который слушает порт %PORT%...

for /f "tokens=5" %%a in ('netstat -aon ^| findstr ":%PORT% "') do (
    set PID=%%a
    echo Найден PID: !PID!
    taskkill /PID !PID! /F
)

echo Готово.
pause
