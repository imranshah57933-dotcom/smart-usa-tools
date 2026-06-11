import Link from "next/link";
import type { Tool } from "@/data/tools";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { toolCategoryAccents } from "@/lib/cardAccents";

interface ToolCardProps {
  tool: Tool;
  compact?: boolean;
}

export function ToolCard({ tool, compact }: ToolCardProps) {
  const Icon = tool.icon;
  const accent = toolCategoryAccents[tool.category];

  return (
    <article
      className={cn(
        "card-vibrant card-interactive group relative flex h-full flex-col overflow-hidden",
        accent.glow,
        compact ? "p-5" : "p-6"
      )}
    >
      <div
        className={cn("absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r", accent.bar)}
        aria-hidden
      />
      <div
        className={cn(
          "pointer-events-none absolute -right-6 -top-6 h-24 w-24 rounded-full bg-gradient-to-br opacity-40 blur-2xl",
          accent.bar
        )}
        aria-hidden
      />

      <div className="relative mb-4 flex items-start justify-between gap-3">
        <div
          className={cn(
            "flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br text-white shadow-lg transition-transform duration-200 group-hover:scale-110",
            accent.icon
          )}
        >
          <Icon className="h-5 w-5" aria-hidden />
        </div>
        <span
          className={cn(
            "shrink-0 rounded-full border px-3 py-1 text-xs font-semibold",
            accent.badge
          )}
        >
          {tool.categoryLabel}
        </span>
      </div>
      <h3 className={cn("relative font-semibold text-text", compact ? "text-base" : "text-lg")}>
        {tool.title}
      </h3>
      <p className="relative mt-2 flex-1 text-sm leading-relaxed text-text-body">
        {tool.description}
      </p>
      <Link
        href={tool.route}
        className="relative mt-5 inline-flex w-fit items-center gap-1.5 rounded-lg bg-brand-50 px-3 py-1.5 text-sm font-semibold text-brand-700 transition-all hover:bg-brand-600 hover:text-white"
      >
        Open Tool
        <ArrowRight
          className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
          aria-hidden
        />
      </Link>
    </article>
  );
}
