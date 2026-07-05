#!/usr/bin/env bash
# Pull the latest site onto the VPS. Run from anywhere: bash /var/www/nikhilsai.uk/deploy/update.sh
set -euo pipefail
cd /var/www/nikhilsai.uk
git pull --ff-only
echo "Site updated: $(git log --oneline -1)"
