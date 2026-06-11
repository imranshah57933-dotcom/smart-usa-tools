import type { Tool } from "@/data/tools";
import { ToolCard } from "./ToolCard";

interface RelatedToolsProps {
  tools: Tool[];
}

export function RelatedTools({ tools }: RelatedToolsProps) {
  if (tools.length === 0) return null;

  return (
    <section className="rounded-2xl border border-border bg-surface-alt p-6 sm:p-8">
      <h2 className="mb-6 text-2xl font-semibold text-text">Related Tools</h2>
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {tools.map((tool) => (
          <ToolCard key={tool.id} tool={tool} compact />
        ))}
      </div>
    </section>
  );
}
