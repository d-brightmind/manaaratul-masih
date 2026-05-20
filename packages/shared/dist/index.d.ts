export declare const roles: readonly ["SUPER_ADMIN", "ADMIN", "ADMISSION_OFFICER", "ACCOUNTANT", "TEACHER", "PARENT", "STUDENT", "LIBRARIAN", "HOSTEL_MANAGER", "HR_MANAGER"];
export type Role = (typeof roles)[number];
export declare const roleLabels: Record<Role, string>;
export type Locale = "en" | "ar";
export type ApplicationStatus = "DRAFT" | "SUBMITTED" | "UNDER_REVIEW" | "INTERVIEW_SCHEDULED" | "EXAM_SCHEDULED" | "WAITLISTED" | "APPROVED" | "REJECTED" | "ONBOARDED";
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
