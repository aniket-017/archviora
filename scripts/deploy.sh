#!/usr/bin/env bash
# Runs on the server after GitHub Actions has uploaded the code.
set -euo pipefail
APP_DIR="$(cd "$(dirname "$0")/.." && pwd)"
cd "$APP_DIR"

# Load Node if it was installed with nvm (non-interactive SSH does not read .bashrc)
export NVM_DIR="$HOME/.nvm"
[ -s "$NVM_DIR/nvm.sh" ] && . "$NVM_DIR/nvm.sh"
export PATH="$PATH:/usr/local/bin:$HOME/.npm-global/bin"

echo "Node $(node -v), npm $(npm -v)"
echo "Installing packages..."
npm ci --no-audit --no-fund

echo "Building..."
npm run build

echo "Starting or reloading with PM2 on port 7452..."
pm2 startOrReload ecosystem.config.js --update-env
pm2 save
echo "Deploy finished."
