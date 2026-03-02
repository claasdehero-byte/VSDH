#!/bin/bash
cd "$(dirname "$0")"
echo "Installing dependencies..."
pip3 install -r requirements.txt
echo "Building APP..."
# Remove old build/dist to ensure fresh start
rm -rf build dist
pyinstaller --noconfirm --windowed \
    --add-data "assets:assets" \
    --add-data "components:components" \
    --add-data "data:data" \
    --add-data "index.html:." \
    --add-data "style.css:." \
    --add-data "main.js:." \
    --add-data "manifest.json:." \
    --add-data "service-worker.js:." \
    --collect-all eel \
    --name "HygieneSkillLab" app.py
echo "Build complete! The app is in the 'dist' folder."
chmod +x dist/HygieneSkillLab
