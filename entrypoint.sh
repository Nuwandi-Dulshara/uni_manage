#!/usr/bin/env bash
set -e

# Generate key if missing
if ! grep -q "^APP_KEY=base64:" .env; then
  php artisan key:generate --force || true
fi

# Link storage & warm caches
php artisan storage:link || true
php artisan config:cache || true
php artisan route:cache || true
php artisan view:cache || true

# Optional: run migrations automatically
# php artisan migrate --force || true

exec php-fpm
