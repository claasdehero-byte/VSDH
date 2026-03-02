@echo off
echo Installing dependencies...
pip install -r requirements.txt
echo Building EXE...
pyinstaller --noconfirm --onefile --windowed --add-data "assets;assets" --add-data "components;components" --add-data "data;data" --add-data "index.html;." --add-data "style.css;." --add-data "main.js;." --add-data "manifest.json;." --add-data "service-worker.js;." --name "HygieneSkillLab" app.py
echo Build complete! The executable is in the 'dist' folder.
pause
