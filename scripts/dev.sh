#!/bin/sh
set -e

# The project is bind-mounted at /src (Windows -> WSL 9p mount). inotify does
# not work on that mount, so mirror the source into the container filesystem
# (/app) where the Next.js watcher receives native file events.
SYNC_EXCLUDES="--exclude node_modules --exclude .next --exclude .git"
rsync -a --delete $SYNC_EXCLUDES /src/ /app/
(while true; do
  sleep 2
  rsync -a --delete $SYNC_EXCLUDES /src/ /app/ || true
done) &

# Install dependencies only when package-lock.json changed since last install.
lock_hash="$(sha1sum package-lock.json | cut -d' ' -f1)"
if [ "$lock_hash" != "$(cat node_modules/.lock-hash 2>/dev/null)" ]; then
  npm ci --no-audit --no-fund
  echo "$lock_hash" > node_modules/.lock-hash
fi

exec npm run dev -- -H 0.0.0.0
