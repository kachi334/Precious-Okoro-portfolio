#!/bin/zsh
# Double-click to see the site at http://localhost:4321
cd "$(dirname "$0")"
[ -f "$HOME/.zprofile" ] && source "$HOME/.zprofile" 2>/dev/null
[ -f "$HOME/.zshrc" ] && source "$HOME/.zshrc" 2>/dev/null
export PATH="$PATH:/opt/homebrew/bin:/usr/local/bin"
(sleep 2; open "http://localhost:4321") &
if command -v node >/dev/null 2>&1; then
  node serve.mjs
elif command -v python3 >/dev/null 2>&1; then
  echo "Your site is running at http://localhost:4321. Keep this window open."
  python3 -m http.server 4321 --bind 127.0.0.1 --directory public
else
  echo "This needs Node. Install it from https://nodejs.org, then double-click this file again."
fi
