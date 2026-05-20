export const roles = [
  "SUPER_ADMIN",
  "ADMIN",
  "ADMISSION_OFFICER",
  "ACCOUNTANT",
  "TEACHER",
  "PARENT",
  "STUDENT",
  "LIBRARIAN",
  "HOSTEL_MANAGER",
  "HR_MANAGER"
] as const;

export type Role = (typeof roles)[number];

export const roleLabels: Record<Role, string> = {
  SUPER_ADMIN: "Super Admin",
  ADMIN: "Admin",
  ADMISSION_OFFICER: "Admission Officer",
  ACCOUNTANT: "Accountant",
  TEACHER: "Teacher",
  PARENT: "Parent",
  STUDENT: "Student",
  LIBRARIAN: "Librarian",
  HOSTEL_MANAGER: "Hostel Manager",
  HR_MANAGER: "HR Manager"
};

export type Locale = "en" | "ar";

export type ApplicationStatus =
  | "DRAFT"
  | "SUBMITTED"
  | "UNDER_REVIEW"
  | "INTERVIEW_SCHEDULED"
  | "EXAM_SCHEDULED"
  | "WAITLISTED"
  | "APPROVED"
  | "REJECTED"
  | "ONBOARDED";

export type PaymentStatus = "PENDING" | "PARTIAL" | "PAID" | "OVERDUE" | "WAIVED";

export interface DashboardMetric {
  label: string;
  value: string;
  change: string;
  tone: "emerald" | "blue" | "amber" | "rose" | "violet";
}

export interface AuditEvent {
  id: string;
  actor: string;
  action: string;
  module: string;
  createdAt: string;
}
