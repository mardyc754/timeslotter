#!/bin/sh
if [ -d "/secrets" ] && [ -f "/secrets/.env" ]; then
  cp /secrets/.env /app/apps/admin-server/.env
  echo "Loaded environment from mounted secret"
fi
exec node dist/main.js
