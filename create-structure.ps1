# Create main folders
New-Item -ItemType Directory -Force -Path "src/components"
New-Item -ItemType Directory -Force -Path "src/pages"
New-Item -ItemType Directory -Force -Path "src/data"
New-Item -ItemType Directory -Force -Path "src/utils"

# Create files
New-Item -ItemType File -Force -Path "src/App.jsx"
New-Item -ItemType File -Force -Path "src/main.jsx"

Write-Host "✅ Folder structure created successfully!"
