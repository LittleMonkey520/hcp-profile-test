#!/usr/bin/env bash
# Usage: bash scripts/open-figma-mcp.sh [figma-file-url]
set -euo pipefail

FIGMA_URL="${1:-}"

if [[ -n "$FIGMA_URL" ]]; then
  FILE_KEY=$(echo "$FIGMA_URL" | grep -oE 'figma\.com/(design|file)/([^/?]+)' | awk -F'/' '{print $3}')
  if [[ -n "$FILE_KEY" ]]; then
    echo "Opening Figma file..."
    open "figma://file/${FILE_KEY}"
  else
    open -a Figma
  fi
else
  open -a Figma
fi

echo "Waiting for Figma to load..."
sleep 5

ACCESS_CHECK=$(osascript -e 'tell application "System Events" to return name of first process whose frontmost is true' 2>&1 || true)
if echo "$ACCESS_CHECK" | grep -q "not allowed\|disabled"; then
  echo ""
  echo "⚠  Accessibility permission required to auto-launch the plugin."
  echo "   System Settings → Privacy & Security → Accessibility → add Terminal"
  echo ""
  echo "▶ Start the plugin manually:"
  echo "  Plugins → Development → Figma Desktop Bridge"
  exit 0
fi

echo "Launching Figma Desktop Bridge plugin..."
for i in 1 2 3 4 5; do
  RESULT=$(osascript 2>&1 <<'APPLESCRIPT'
tell application "Figma" to activate
delay 0.5
tell application "System Events"
  tell process "Figma"
    try
      click menu item "Plugins" of menu bar 1
      delay 0.4
      click menu item "Development" of menu "Plugins" of menu bar 1
      delay 0.4
      click menu item "Figma Desktop Bridge" of menu "Development" of menu "Plugins" of menu bar 1
      return "ok"
    on error errMsg
      return errMsg
    end try
  end tell
end tell
APPLESCRIPT
  )
  if [[ "$RESULT" == "ok" ]]; then
    echo "✔ Figma Desktop Bridge plugin launched."
    exit 0
  fi
  sleep 2
done

echo "⚠  Could not auto-launch plugin. Start it manually:"
echo "   Plugins → Development → Figma Desktop Bridge"
