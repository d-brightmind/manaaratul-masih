import { X } from "lucide-react";
import { Button } from "./Button";

export function Modal({ open, title, onClose, children }: { open: boolean; title: string; onClose: () => void; children: React.ReactNode }) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 grid place-items-center bg-black/40 p-4">
      <section className="surface w-full max-w-lg rounded-lg p-5">
        <div className="flex items-center justify-between gap-4">
          <h2 className="text-lg font-bold text-ink dark:text-white">{title}</h2>
          <Button variant="ghost" onClick={onClose} aria-label="Close" icon={<X size={18} />} />
        </div>
        <div className="mt-5">{children}</div>
      </section>
    </div>
  );
}
