export function FormField({ label, placeholder, type = "text" }: { label: string; placeholder: string; type?: string }) {
  return (
    <label className="grid gap-2 text-sm font-semibold text-ink dark:text-white">
      {label}
      <input
        className="focus-ring min-h-11 rounded-md border border-black/10 bg-white px-3 text-sm text-ink placeholder:text-ink/40 dark:border-white/10 dark:bg-white/10 dark:text-white dark:placeholder:text-white/40"
        type={type}
        placeholder={placeholder}
      />
    </label>
  );
}
