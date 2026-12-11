# MD HelpDesk

MD HelpDesk is an internal IT service-management foundation for MD Call Center. It combines a Laravel 12 REST API with a React 19/Vite dashboard and a normalized SQLite/MySQL-compatible schema.

## Architecture

- **Backend:** Laravel 12, PHP 8.2+, Sanctum token authentication, request validation, role-aware ticket queries, paginated API responses.
- **Frontend:** React 19, TypeScript/TSX, Vite, Tailwind CSS v4, Lucide icons, Recharts.
- **Data model:** users, departments, ticket categories, tickets, comments, histories, equipment, knowledge articles, activity logs, notifications.

## Local setup

```bash
composer install
npm install
php artisan migrate:fresh --seed
npm run build
php artisan serve
```

The default local database is SQLite (`database/database.sqlite`). For deployment, set the `DB_*` variables in `.env` to MySQL and run the same migrations.

Seed accounts use the password `password`:

- `admin@mdcallcenter.local` — administrator
- `employee@mdcallcenter.local` — employee

## API slice

- `POST /api/login`
- `GET /api/me`
- `GET|POST /api/tickets`
- `GET|PUT /api/tickets/{ticket}`
- `POST /api/logout`

The employee ticket index is scoped to the authenticated requester. Staff can see the shared queue. Internal comments are filtered from non-staff ticket responses.

## Next implementation increments

The foundation is intentionally incremental: add Form Request classes and Policies around the current ticket controller, then complete comment/attachment workflows, equipment and knowledge-base controllers, notifications, activity-history writes, and feature tests before production rollout.
