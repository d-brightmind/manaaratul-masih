# API Endpoints (Step 4+)

## Auth
- POST `/api/v1/auth/login`
- POST `/api/v1/auth/refresh`
- POST `/api/v1/auth/logout`
- POST `/api/v1/auth/2fa/verify`

## Admissions
- POST `/api/v1/admissions/applications`
- GET `/api/v1/admissions/applications/:id`
- GET `/api/v1/admissions/applications?status=&program=&dateFrom=&dateTo=`
- PATCH `/api/v1/admissions/applications/:id/status`

## Students
- GET `/api/v1/students`
- POST `/api/v1/students`
- GET `/api/v1/students/:id/transcript`

## Academics
- CRUD `/api/v1/academics/sessions`
- CRUD `/api/v1/academics/classes`
- POST `/api/v1/academics/results/compute`
- GET `/api/v1/academics/quran-progress/:studentId`

## Finance
- POST `/api/v1/finance/invoices`
- POST `/api/v1/finance/payments/checkout/:gateway`
- GET `/api/v1/finance/reports/outstanding`

## Communication
- POST `/api/v1/comms/notifications`
- POST `/api/v1/comms/broadcasts/parents`

## Analytics
- GET `/api/v1/analytics/dashboard`
- GET `/api/v1/analytics/attendance`
- GET `/api/v1/analytics/quran-memorization`

