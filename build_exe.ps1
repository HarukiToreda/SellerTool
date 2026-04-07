python -m pip install --upgrade pip
python -m pip install -r .\requirements.txt
python -m PyInstaller --noconfirm --clean --onefile --windowed --name TindieSalesDashboard .\tindie_sales_app.py

Write-Host ""
Write-Host "Build finished."
Write-Host "Run: .\\dist\\TindieSalesDashboard.exe"
