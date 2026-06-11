import type { Metadata } from "next";
import Link from "next/link";
import { ToolCard } from "@/components/ToolCard";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { tools, categoryLabels, type ToolCategory } from "@/data/tools";
import { createMetadata } from "@/lib/seo";

export const metadata: Metadata = createMetadata({
  title: "Free USA Calculators & Tools",
  description:
    "Browse all free calculators, generators, and tools for everyday life in the United States.",
  path: "/tools",
});

interface ToolsPageProps {
  searchParams: Promise<{ category?: string }>;
}

export default async function ToolsPage({ searchParams }: ToolsPageProps) {
  const params = await searchParams;
  const category = params.category as ToolCategory | undefined;
  const filtered = category ? tools.filter((t) => t.category === category) : tools;
  const categoryName = category ? categoryLabels[category] : null;

  return (
    <div className="container-main py-8 sm:py-12">
      <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Tools" }]} />
      <header className="mb-10">
        <h1 className="text-3xl font-bold text-text sm:text-4xl">
          {categoryName ? `${categoryName} Tools` : "All Calculators & Tools"}
        </h1>
        <p className="mt-4 max-w-2xl text-text-body">
          Free calculators, generators, and utilities built for daily life in the United States.
        </p>
      </header>

      <div className="mb-8 flex flex-wrap gap-2">
        <Link
          href="/tools"
          className={`rounded-full border px-4 py-1.5 text-sm font-medium transition-all duration-200 ${
            !category
              ? "border-brand-600 bg-brand-600 text-white shadow-sm"
              : "border-border bg-white text-text-muted hover:border-brand-200 hover:bg-brand-50 hover:text-brand-700"
          }`}
        >
          All
        </Link>
        {(Object.entries(categoryLabels) as [ToolCategory, string][]).map(([key, label]) => (
          <Link
            key={key}
            href={`/tools?category=${key}`}
            className={`rounded-full border px-4 py-1.5 text-sm font-medium transition-all duration-200 ${
              category === key
                ? "border-brand-600 bg-brand-600 text-white shadow-sm"
                : "border-border bg-white text-text-muted hover:border-brand-200 hover:bg-brand-50 hover:text-brand-700"
            }`}
          >
            {label}
          </Link>
        ))}
      </div>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((tool) => (
          <ToolCard key={tool.id} tool={tool} />
        ))}
      </div>
    </div>
  );
}
