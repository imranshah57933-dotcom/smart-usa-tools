import type { ToolFAQ } from "@/data/tools";

interface FAQProps {
  items: ToolFAQ[];
  title?: string;
}

export function FAQ({ items, title = "Frequently Asked Questions" }: FAQProps) {
  return (
    <section>
      <h2 className="mb-6 text-2xl font-semibold text-text">{title}</h2>
      <div className="space-y-3">
        {items.map((item) => (
          <details key={item.question} className="group card overflow-hidden transition-shadow hover:shadow-md">
            <summary className="cursor-pointer list-none px-6 py-4 font-medium text-text transition-colors hover:bg-surface-alt [&::-webkit-details-marker]:hidden">
              <span className="flex items-center justify-between gap-4">
                {item.question}
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-brand-50 text-lg leading-none text-brand-600 transition-all group-open:rotate-45 group-open:bg-brand-100">
                  +
                </span>
              </span>
            </summary>
            <div className="border-t border-border bg-surface px-6 py-4 text-sm leading-relaxed text-text-body">
              {item.answer}
            </div>
          </details>
        ))}
      </div>
    </section>
  );
}
