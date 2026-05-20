# API Endpoints

Base URL: `/api`

| Method | Path | Purpose | Roles |
| --- | --- | --- | --- |
| GET | `/health` | Health check | Public |
| POST | `/auth/login` | Email/password login | Public |
| GET | `/dashboard` | Metrics and audit events | Authenticated |
| GET | `/admissions` | List applications | Authenticated |
| POST | `/admissions` | Submit online application | Public |
| PATCH | `/admissions/:id/status` | Approve, reject, waitlist, schedule interview/exam | Super Admin, Admin, Admission Officer |
| GET | `/students` | List student profiles | Authenticated |
| POST | `/students` | Create student profile | Super Admin, Admin |
| GET | `/academics` | Sessions, classes, subjects, Quran progress | Authenticated |
| GET | `/finance` | Invoices, payments, expenses | Finance-capable roles |
| GET | `/communications` | Announcements and messages | Authenticated |
| GET | `/reports` | Exportable reports | Super Admin, Admin, Accountant, HR |

Swagger UI is served at `/docs`.
