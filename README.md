# Manaaral Masih Arabic Institute Management System

A production-oriented React + TypeScript + TailwindCSS frontend and Node.js + Express + Prisma backend foundation for a multilingual Islamic/Arabic institute platform.

## What is included

- Public institute website with Arabic/English switching and RTL support
- Role-aware dashboards for super admin, admin, admissions, accountant, teacher, parent, student, librarian, hostel manager, and HR manager
- Admission, student, academic, finance, communication, library, hostel, transport, document, reporting, and settings architecture
- PostgreSQL Prisma schema with multi-campus and multi-tenant-ready entities
- JWT auth, RBAC middleware, secure Express defaults, validation, rate limiting, logging, and OpenAPI docs
- Seed data for all roles and core operational modules
- Responsive dashboard UI with loading, empty, error, table, modal, form, toast, chart, and card components

## Quick start

```bash
npm install
Copy-Item .env.example apps/api/.env
docker compose up -d
npm run db:generate
npm run db:migrate
npm run db:seed
npm run dev
```

Frontend: http://localhost:5173  
API: http://localhost:4000/api  
OpenAPI: http://localhost:4000/docs

## Sample users

All seed users use the password `Password123!`.

- `superadmin@manaaral.edu.ng`
- `admin@manaaral.edu.ng`
- `admissions@manaaral.edu.ng`
- `accountant@manaaral.edu.ng`
- `teacher@manaaral.edu.ng`
- `parent@manaaral.edu.ng`
- `student@manaaral.edu.ng`
- `librarian@manaaral.edu.ng`
- `hostel@manaaral.edu.ng`
- `hr@manaaral.edu.ng`

## Project layout

```text
apps/
  api/      Express API, Prisma schema, services, modules, OpenAPI
  web/      React app, Tailwind design system, pages, i18n
packages/
  shared/   Shared domain types and constants
docs/       Architecture, ERD, API, auth, deployment notes
```

## Documentation

- [Architecture](docs/ARCHITECTURE.md)
- [ERD](docs/ERD.md)
- [API endpoints](docs/API.md)
- [Authentication flows](docs/AUTHENTICATION.md)
- [Deployment](docs/DEPLOYMENT.md)
