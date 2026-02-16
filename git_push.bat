@echo off

:: 设置Git路径
set GIT_PATH="C:\Program Files\Git\bin\git.exe"

:: 检查Git是否存在
if not exist %GIT_PATH% (
    echo Git not found at %GIT_PATH%
    echo Please check your Git installation path
    pause
    exit /b 1
)

echo Initializing Git repository...
%GIT_PATH% init

if errorlevel 1 (
    echo Failed to initialize Git repository
    pause
    exit /b 1
)

echo Adding remote repository...
%GIT_PATH% remote add origin https://github.com/HANGcz/20260215PlantsVsZombies.git

if errorlevel 1 (
    echo Failed to add remote repository
    pause
    exit /b 1
)

echo Creating and switching to test1 branch...
%GIT_PATH% checkout -b test1

if errorlevel 1 (
    echo Failed to create branch
    pause
    exit /b 1
)

echo Adding all files...
%GIT_PATH% add .

if errorlevel 1 (
    echo Failed to add files
    pause
    exit /b 1
)

echo Committing changes...
%GIT_PATH% commit -m "Initial commit of 小白守卫战：小金毛来袭！"

if errorlevel 1 (
    echo Failed to commit changes
    pause
    exit /b 1
)

echo Pushing to remote repository...
%GIT_PATH% push -u origin test1

if errorlevel 1 (
    echo Failed to push to remote repository
    echo Please check your network connection and GitHub credentials
    pause
    exit /b 1
)

echo Git push completed successfully!
pause
