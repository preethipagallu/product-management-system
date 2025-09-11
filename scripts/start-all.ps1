# start-all.ps1
# --------------------------
# This script starts MongoDB, backend, and frontend
# Make sure paths are correct for your system

# 1️⃣ Start MongoDB
Write-Host "Starting MongoDB..."
Start-Process "C:\Program Files\MongoDB\Server\8.0\bin\mongod.exe" -ArgumentList "--dbpath C:\data\db" -NoNewWindow
Start-Sleep -Seconds 5  # wait 5 seconds for MongoDB to start

# 2️⃣ Start Backend
Write-Host "Starting Backend..."
Set-Location "C:\Users\Sowmya\product-management-system\backend"
Start-Process "cmd.exe" -ArgumentList "/c npm start" -NoNewWindow
Start-Sleep -Seconds 5  # wait 5 seconds for backend to start

# 3️⃣ Start Frontend
Write-Host "Starting Frontend..."
Set-Location "C:\Users\Sowmya\product-management-system\frontend"
Start-Process "cmd.exe" -ArgumentList "/c npm start" -NoNewWindow

Write-Host "All services started!"
