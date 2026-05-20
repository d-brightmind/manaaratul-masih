# ERD Structure

```mermaid
erDiagram
  Tenant ||--o{ Campus : owns
  Tenant ||--o{ User : contains
  Campus ||--o{ User : hosts
  User ||--|| Profile : has
  User ||--o| Student : may_be
  User ||--o| Staff : may_be
  User ||--o| Guardian : may_be
  Student ||--o{ StudentGuardian : links
  Guardian ||--o{ StudentGuardian : links
  Campus ||--o{ ClassRoom : offers
  ClassRoom ||--o{ Student : enrolls
  ClassRoom ||--o{ Subject : teaches
  Student ||--o{ Attendance : records
  Student ||--o{ QuranProgress : tracks
  Student ||--o{ Invoice : billed
  Invoice ||--o{ Payment : receives
  AcademicSession ||--o{ Term : contains
```

The Prisma schema in `apps/api/prisma/schema.prisma` is the source of truth.
