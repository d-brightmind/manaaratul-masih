import { CheckCircle2 } from "lucide-react";

export function Toast({ message }: { message: string }) {
  return (
    <div className="fixed bottom-5 right-5 z-40 flex items-center gap-3 rounded-lg bg-ink px-4 py-3 text-sm font-semibold text-white shadow-soft dark:bg-white dark:text-ink">
      <CheckCircle2 size={18} />
      {message}
    </div>
  );
}
