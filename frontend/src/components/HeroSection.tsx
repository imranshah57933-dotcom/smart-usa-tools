import { SearchBar } from "./SearchBar";
import { Button } from "./ui/Button";
import { tools, heroQuickLinks } from "@/data/tools";

export function HeroSection() {
  const quickTools = heroQuickLinks
    .map((slug) => tools.find((t) => t.slug === slug))
    .filter(Boolean);

  return (
    <section className="relative overflow-hidden bg-white section-padding">
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-brand-50 via-surface to-surface"
        aria-hidden
      />
      <div className="container-main relative text-center">
        <span className="mb-4 inline-flex items-center rounded-full border border-brand-100 bg-brand-50 px-4 py-1.5 text-xs font-medium text-brand-700">
          Free tools for everyday life in the USA
        </span>
        <h1 className="mx-auto max-w-3xl text-3xl font-bold tracking-tight text-text sm:text-4xl lg:text-5xl">
          Free USA Calculators &amp; Everyday Tools
        </h1>
        <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-text-body sm:text-lg">
          Calculate paychecks, rent, loans, taxes, tips, invoices, letters, and more — simple
          tools built for daily life in the United States.
        </p>

        <div className="mx-auto mt-8 max-w-xl">
          <SearchBar />
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-center gap-2">
          {quickTools.map((tool) => (
            <Button key={tool!.slug} href={tool!.route} variant="secondary" size="sm">
              {tool!.title}
            </Button>
          ))}
        </div>

        <div className="mt-8">
          <Button href="/tools" size="lg">
            Explore All Tools
          </Button>
        </div>
      </div>
    </section>
  );
}
