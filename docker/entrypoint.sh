#!/bin/sh
set -eu

if [ ! -f database/database.sqlite ]; then
  touch database/database.sqlite
fi

php artisan config:clear
php artisan migrate --force
php artisan db:seed --force
php artisan config:cache

chown -R www-data:www-data storage bootstrap/cache database
exec apache2-foreground
