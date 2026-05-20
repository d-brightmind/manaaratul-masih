export type Locale = "en" | "ar";

export interface DashboardMetric {
  label: string;
  value: string;
  change: string;
  tone: "emerald" | "blue" | "amber" | "rose" | "violet";
}
