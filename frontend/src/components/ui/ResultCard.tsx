import { cn } from "@/lib/utils";

interface ResultItem {
  label: string;
  value: string;
  highlight?: boolean;
}

interface ResultCardProps {
  title?: string;
  items: ResultItem[];
  className?: string;
  notice?: string;
}

export function ResultCard({ title = "Results", items, className, notice }: ResultCardProps) {
  return (
    <div className={cn("card p-6 sm:p-8", className)}>
      <h3 className="mb-5 text-lg font-semibold text-text">{title}</h3>
      <dl className="space-y-3">
        {items.map((item) => (
          <div
            key={item.label}
            className={cn(
              "flex items-center justify-between rounded-xl border px-4 py-3.5 transition-colors",
              item.highlight
                ? "border-brand-100 bg-brand-50"
                : "border-transparent bg-surface-alt"
            )}
          >
            <dt className="text-sm text-text-muted">{item.label}</dt>
            <dd
              className={cn(
                "text-sm font-semibold tabular-nums",
                item.highlight ? "text-lg text-brand-700" : "text-text"
              )}
            >
              {item.value}
            </dd>
          </div>
        ))}
      </dl>
      {notice && (
        <p className="mt-5 rounded-xl border border-warning-soft bg-warning-soft px-4 py-3 text-sm text-warning-text">
          {notice}
        </p>
      )}
    </div>
  );
}
