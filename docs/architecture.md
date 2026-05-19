# Architecture Setup (Step 1)

## High-level
- **Presentation layer**: React web app with public landing + protected portals.
- **API layer**: Express REST API with modular domain modules.
- **Domain services**: business logic per bounded context (admissions, academics, finance, HR...).
- **Data layer**: PostgreSQL + Prisma + Redis caching.
- **Async layer**: queue workers for notifications, exports, analytics.
- **Realtime**: Socket.IO for alerts, live classes, status changes.

## Multi-tenancy + Multi-campus
- Shared database, tenant isolation via `tenant_id` column in all tenant-scoped tables.
- Campus/branch hierarchy under tenant.
- RBAC scoped by tenant + campus.

## Core backend modules
1. auth
2. users-rbac
3. admissions
4. students
5. parents
6. staff-hr
7. academics
8. exams-cbt
9. finance
10. library
11. hostel
12. transport
13. communication
14. documents
15. analytics
16. settings

## Non-functional requirements
- Horizontal scaling (stateless API + shared Redis/session store)
- OWASP protections: helmet, rate limit, CSRF strategy, validation
- Audit logging + immutable financial events
- Observability: structured logs + tracing hooks

