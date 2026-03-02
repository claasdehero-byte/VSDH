@echo off
cd /d "%~dp0"
echo Starting Hygiene Skill Lab...
echo Please keep this window open while playing.
start "" "http://localhost:8001"
python -m http.server 8001
