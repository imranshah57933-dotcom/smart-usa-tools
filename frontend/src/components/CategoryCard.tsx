import Link from "next/link";
import type { Category } from "@/data/categories";
import { categories } from "@/data/categories";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { categoryCardAccents } from "@/lib/cardAccents";

interface CategoryCardProps {
  category: Category;
}

export function CategoryCard({ category }: CategoryCardProps) {
  const Icon = category.icon;
  const index = categories.findIndex((c) => c.id === category.id);
  const accent = categoryCardAccents[index] ?? categoryCardAccents[0];

  return (
    <Link
      href={category.href}
      className={cn(
        "card-vibrant card-interactive group relative block h-full overflow-hidden p-6",
        accent.glow
      )}
    >
      <div
        className={cn("absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r", accent.bar)}
        aria-hidden
      />
      <div
        className={cn(
          "pointer-events-none absolute -right-8 -top-8 h-28 w-28 rounded-full bg-gradient-to-br opacity-30 blur-2xl",
          accent.bar
        )}
        aria-hidden
      />

      <div
        className={cn(
          "relative mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br text-white shadow-lg transition-transform duration-200 group-hover:scale-110",
          accent.icon
        )}
      >
        <Icon className="h-7 w-7" aria-hidden />
      </div>
      <h3 className="relative text-lg font-semibold text-text">{category.name}</h3>
      <p className="relative mt-2 text-sm leading-relaxed text-text-body">{category.description}</p>
      <span className="relative mt-5 inline-flex items-center gap-1 rounded-lg bg-white/80 px-3 py-1.5 text-sm font-semibold text-brand-600 shadow-sm transition-all group-hover:bg-brand-600 group-hover:text-white">
        Browse
        <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden />
      </span>
    </Link>
  );
}
