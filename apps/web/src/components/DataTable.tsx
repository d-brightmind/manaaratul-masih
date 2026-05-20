type Column<T> = {
  key: keyof T;
  label: string;
};

export function DataTable<T extends Record<string, string>>({ columns, rows }: { columns: Column<T>[]; rows: T[] }) {
  if (rows.length === 0) {
    return <div className="surface rounded-lg p-8 text-center text-sm text-ink/65 dark:text-white/65">No records match this view.</div>;
  }

  return (
    <div className="surface overflow-hidden rounded-lg">
      <div className="overflow-x-auto">
        <table className="min-w-full text-sm">
          <thead className="bg-mist/80 text-left text-xs uppercase tracking-wide text-ink/60 dark:bg-white/10 dark:text-white/60">
            <tr>
              {columns.map((column) => (
                <th key={String(column.key)} className="px-4 py-3 font-bold">
                  {column.label}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-black/10 dark:divide-white/10">
            {rows.map((row, index) => (
              <tr key={index} className="hover:bg-mist/50 dark:hover:bg-white/5">
                {columns.map((column) => (
                  <td key={String(column.key)} className="whitespace-nowrap px-4 py-3 text-ink/80 dark:text-white/80">
                    {row[column.key]}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
