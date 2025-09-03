# ----------- Stage 1: Build Vite assets -----------
FROM node:18-bullseye AS vite-build
WORKDIR /app
COPY package*.json ./
COPY resources ./resources
COPY vite.config.* ./
COPY public ./public
RUN npm ci
RUN npm run build

# ----------- Stage 2: PHP-FPM + Laravel -----------
FROM php:8.2-fpm

# OS & PHP extensions
RUN apt-get update && apt-get install -y \
    git unzip libpng-dev libjpeg-dev libfreetype6-dev libzip-dev libxml2-dev \
    libonig-dev libpq-dev curl nano \
 && docker-php-ext-configure gd --with-freetype --with-jpeg \
 && docker-php-ext-install pdo pdo_mysql gd zip \
 && rm -rf /var/lib/apt/lists/*

# Composer
COPY --from=composer:2.7 /usr/bin/composer /usr/bin/composer

WORKDIR /var/www
COPY . .

# PHP deps (no dev)
RUN composer install --no-dev --optimize-autoloader --no-interaction --prefer-dist

# Copy built assets to public/build
RUN rm -rf public/build && mkdir -p public/build
COPY --from=vite-build /app/dist/ ./public/build/

# Pre-warm caches (ignore if env not fully ready)
RUN php artisan config:cache || true \
 && php artisan route:cache || true \
 && php artisan view:cache || true

# Permissions (Linux container; safe even from Windows host)
RUN chown -R www-data:www-data storage bootstrap/cache

# Entrypoint
COPY entrypoint.sh /entrypoint.sh
RUN chmod +x /entrypoint.sh

EXPOSE 9000
CMD ["/entrypoint.sh"]
