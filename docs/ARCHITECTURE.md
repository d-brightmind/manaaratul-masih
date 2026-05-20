# Architecture

The system is structured as a modular monorepo.

```text
apps/api
  src/config        Environment and database clients
  src/middleware    Auth, RBAC, validation, error handling, rate limiting
  src/modules       Feature modules with route/controller/service boundaries
  src/services      Shared services: notification, storage, payment, PDF, audit
  prisma            PostgreSQL schema and seed data

apps/web
  src/components    Reusable UI primitives
  src/data          API adapters and development mocks
  src/i18n          Arabic/English dictionaries and RTL behavior
  src/pages         Landing, dashboards, portals, module screens

packages/shared
  src               Shared roles, statuses, DTOs, and constants
```

## Production concerns

- Multi-campus and multi-tenant data is modeled with `Tenant` and `Campus`.
- RBAC is enforced in API middleware and should also be mirrored in the UI navigation.
- File uploads should be validated server-side, scanned, and stored through Cloudinary or Firebase Storage adapters.
- Notifications are queued through a service boundary so providers can be swapped.
- Payment providers should use signed webhooks and idempotent references.
- Analytics and AI predictions should run as background jobs, not inside request/response paths.
