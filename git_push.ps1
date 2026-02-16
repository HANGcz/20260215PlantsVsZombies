# 设置Git路径
$gitPath = "D:\Git\bin\git.exe"

# 检查Git是否存在
if (-not (Test-Path $gitPath)) {
    Write-Host "Git not found at $gitPath" -ForegroundColor Red
    Write-Host "Please check your Git installation path" -ForegroundColor Yellow
    pause
    exit 1
}

Write-Host "Initializing Git repository..." -ForegroundColor Green
& $gitPath init

if ($LASTEXITCODE -ne 0) {
    Write-Host "Failed to initialize Git repository" -ForegroundColor Red
    pause
    exit 1
}

Write-Host "Setting Git user identity..." -ForegroundColor Green
& $gitPath config user.name "Game Developer"
& $gitPath config user.email "game@example.com"

Write-Host "Checking remote repository..." -ForegroundColor Green
$remoteCheck = & $gitPath remote -v
if ($remoteCheck -notlike "*origin*github.com*HANGcz*20260215PlantsVsZombies*git*") {
    Write-Host "Adding remote repository..." -ForegroundColor Green
    & $gitPath remote add origin https://github.com/HANGcz/20260215PlantsVsZombies.git
    if ($LASTEXITCODE -ne 0) {
        Write-Host "Failed to add remote repository" -ForegroundColor Red
        pause
        exit 1
    }
} else {
    Write-Host "Remote repository already exists, skipping..." -ForegroundColor Yellow
}

Write-Host "Creating and switching to test1 branch..." -ForegroundColor Green
& $gitPath checkout -b test1

if ($LASTEXITCODE -ne 0) {
    Write-Host "Branch already exists, switching to it..." -ForegroundColor Yellow
    & $gitPath checkout test1
    if ($LASTEXITCODE -ne 0) {
        Write-Host "Failed to switch to branch" -ForegroundColor Red
        pause
        exit 1
    }
}

Write-Host "Adding all files..." -ForegroundColor Green
& $gitPath add .

if ($LASTEXITCODE -ne 0) {
    Write-Host "Failed to add files" -ForegroundColor Red
    pause
    exit 1
}

Write-Host "Committing changes..." -ForegroundColor Green
& $gitPath commit -m "Initial commit of 小白守卫战：小金毛来袭！"

if ($LASTEXITCODE -ne 0) {
    Write-Host "Warning: Failed to commit changes" -ForegroundColor Yellow
    Write-Host "This may be because there are no changes to commit" -ForegroundColor Yellow
}

Write-Host "Pushing to remote repository..." -ForegroundColor Green
& $gitPath push -u origin test1

if ($LASTEXITCODE -ne 0) {
    Write-Host "Failed to push to remote repository" -ForegroundColor Red
    Write-Host "Please check your network connection and GitHub credentials" -ForegroundColor Yellow
    pause
    exit 1
}

Write-Host "Git push completed successfully!" -ForegroundColor Green
pause
