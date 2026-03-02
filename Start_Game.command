#!/bin/bash
cd "$(dirname "$0")"
echo "Starting Hygiene Skill Lab..."
echo "Please keep this window open while playing."
python3 -m http.server 8001 &
PID=$!
sleep 2
open "http://localhost:8001"
wait $PID
