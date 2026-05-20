import type { ButtonHTMLAttributes, ReactNode } from "react";
import { clsx } from "clsx";

type Props = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "primary" | "secondary" | "ghost";
  icon?: ReactNode;
};

export function Button({ className, variant = "primary", icon, children, ...props }: Props) {
  return (
    <button
      className={clsx(
        "focus-ring inline-flex min-h-10 items-center justify-center gap-2 rounded-md px-4 py-2 text-sm font-semibold transition",
        variant === "primary" && "bg-palm text-white hover:bg-palm/90",
        variant === "secondary" && "border border-black/10 bg-white text-ink hover:bg-mist dark:border-white/10 dark:bg-white/10 dark:text-white",
        variant === "ghost" && "text-ink hover:bg-black/5 dark:text-white dark:hover:bg-white/10",
        className
      )}
      {...props}
    >
      {icon}
      {children}
    </button>
  );
}
