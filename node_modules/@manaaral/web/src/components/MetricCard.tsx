import { clsx } from "clsx";
import type { DashboardMetric } from "../types";

const toneMap: Record<DashboardMetric["tone"], string> = {
  emerald: "bg-emerald-50 text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-200",
  blue: "bg-blue-50 text-blue-700 dark:bg-blue-500/15 dark:text-blue-200",
  amber: "bg-amber-50 text-amber-700 dark:bg-amber-500/15 dark:text-amber-200",
  rose: "bg-rose-50 text-rose-700 dark:bg-rose-500/15 dark:text-rose-200",
  violet: "bg-violet-50 text-violet-700 dark:bg-violet-500/15 dark:text-violet-200"
};

export function MetricCard({ metric }: { metric: DashboardMetric }) {
  return (
    <article className="surface rounded-lg p-5">
      <div className="text-sm text-ink/65 dark:text-white/65">{metric.label}</div>
      <div className="mt-3 flex items-end justify-between gap-3">
        <strong className="text-2xl font-bold tracking-normal text-ink dark:text-white">{metric.value}</strong>
        <span className={clsx("rounded-md px-2.5 py-1 text-xs font-bold", toneMap[metric.tone])}>{metric.change}</span>
      </div>
    </article>
  );
}
