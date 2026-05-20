import type { DashboardMetric } from "../types";

export const metrics: DashboardMetric[] = [
  { label: "Active students", value: "2,418", change: "+12.4%", tone: "emerald" },
  { label: "Admission pipeline", value: "386", change: "48 approved", tone: "blue" },
  { label: "Outstanding fees", value: "₦18.6m", change: "-7.2%", tone: "amber" },
  { label: "Hifz completion", value: "71%", change: "+9 cohorts", tone: "violet" }
];

export const modules = [
  "Admission Portal",
  "Student Management",
  "Parent Portal",
  "Staff & Teacher HR",
  "Academic Control",
  "CBT & Examination",
  "Finance & Accounting",
  "Library",
  "Hostel",
  "Transport",
  "Communication",
  "Documents",
  "Analytics",
  "System Settings"
];

export const applications = [
  { no: "MMI-2026-AD001", name: "Aminah Ibrahim", program: "Hifz Intensive", status: "Under review", date: "20 May 2026" },
  { no: "MMI-2026-AD002", name: "Bilal Sani", program: "Arabic Foundation", status: "Interview", date: "19 May 2026" },
  { no: "MMI-2026-AD003", name: "Safwan Adeyemi", program: "Weekend Tajweed", status: "Approved", date: "18 May 2026" },
  { no: "MMI-2026-AD004", name: "Hafsa Yunus", program: "Islamic Studies", status: "Exam", date: "18 May 2026" }
];

export const students = [
  { id: "MMI-STU-0001", name: "Zayd Lawal", className: "Arabic Foundation A", attendance: "96%", hifz: "Al-Baqarah 1-25", balance: "₦125,000" },
  { id: "MMI-STU-0002", name: "Maryam Ali", className: "Hifz Level 2", attendance: "91%", hifz: "Aal-Imran 44-68", balance: "₦0" },
  { id: "MMI-STU-0003", name: "Uthman Kareem", className: "Tajweed Advanced", attendance: "88%", hifz: "Juz Amma", balance: "₦45,000" }
];

export const chartData = [
  { month: "Jan", revenue: 18, attendance: 91, admissions: 42 },
  { month: "Feb", revenue: 22, attendance: 93, admissions: 58 },
  { month: "Mar", revenue: 25, attendance: 90, admissions: 64 },
  { month: "Apr", revenue: 21, attendance: 94, admissions: 51 },
  { month: "May", revenue: 30, attendance: 96, admissions: 79 }
];

export const audit = [
  "Admissions approved MMI-2026-AD003",
  "Teacher updated Tajweed assessment for Level 2",
  "Accountant reconciled Paystack settlement",
  "Parent downloaded receipt INV-1024",
  "Admin published Ramadan timetable"
];
