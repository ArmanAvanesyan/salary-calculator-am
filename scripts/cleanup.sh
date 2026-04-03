#!/bin/bash
set -euo pipefail

GREEN='\033[0;32m'
YELLOW='\033[0;33m'
RED='\033[0;31m'
RESET='\033[0m'

info() { echo -e "${GREEN}ℹ${RESET} $1"; }
warn() { echo -e "${YELLOW}⚠${RESET} $1"; }

read -p "⚠️  Delete all node_modules, dist, and caches? (y/N) " -n 1 -r
echo
if [[ ! $REPLY =~ ^[Yy]$ ]]; then
    info "Cleanup cancelled."
    exit 0
fi

find . -name "node_modules" -type d -prune -exec rm -rf {} \; 2>/dev/null || true
find packages -name "dist" -type d -exec rm -rf {} \; 2>/dev/null || true
find apps -name "dist" -type d -exec rm -rf {} \; 2>/dev/null || true
rm -rf coverage .nyc_output playwright-report test-results
rm -f .env

info "Cleanup complete."