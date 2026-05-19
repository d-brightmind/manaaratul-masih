# Manaaratul Masih IMS

Enterprise-ready multilingual Arabic Institute Management System (IMS) monorepo scaffold.

## Stack
- Frontend: React + TypeScript + TailwindCSS + Vite
- Backend: Node.js + Express + TypeScript
- Database: PostgreSQL + Prisma
- Auth: JWT + refresh session strategy
- Realtime: Socket.IO
- i18n/RTL: Arabic + English

## Monorepo Structure
- `apps/web` - public website + portals UI
- `apps/api` - REST API and business services
- `packages/shared` - shared types/validators/constants
- `docs` - architecture, ERD, endpoints, deployment
- `infra` - docker and deployment assets

## Quick Start
```bash
pnpm install
pnpm dev
```

See `.env.example` and `docs/` for complete setup.
