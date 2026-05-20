# Deployment

## Recommended production stack

- Frontend: Vercel, Netlify, or static assets served through a CDN
- API: Render, Fly.io, Railway, AWS ECS, or Kubernetes
- Database: Managed PostgreSQL
- Storage: Cloudinary or Firebase Storage
- Queue: BullMQ with Redis for notifications, PDFs, and analytics jobs

## Build commands

```bash
npm install
npm run build
npm --workspace apps/api run db:generate
npm --workspace apps/api run db:migrate
```

## Environment variables

Use `.env.example` as the template. Production secrets must be stored in the hosting provider secret manager.
