import { HeroSection } from "@/components/HeroSection";
import { ToolCard } from "@/components/ToolCard";
import { CategoryCard } from "@/components/CategoryCard";
import { FAQ } from "@/components/FAQ";
import { Button } from "@/components/ui/Button";
import { categories } from "@/data/categories";
import { tools, popularToolSlugs } from "@/data/tools";
import { JsonLd } from "@/components/JsonLd";
import { getSiteUrl } from "@/lib/seo";
import {
  Shield,
  MapPin,
  Zap,
  Smartphone,
  UserCheck,
  FileCheck,
} from "lucide-react";
import { categoryCardAccents } from "@/lib/cardAccents";
import { cn } from "@/lib/utils";

const homepageFaqs = [
  {
    question: "Are these tools free?",
    answer: "Yes. All basic tools on Smart USA Tools are free to use with no signup required.",
  },
  {
    question: "Are the calculator results official?",
    answer: "No. Results are estimates for informational purposes only. They are not official tax, legal, or financial advice. Always verify with qualified professionals.",
  },
  {
    question: "Do I need to sign up?",
    answer: "No signup is required for basic tools. You can start using calculators and generators immediately.",
  },
  {
    question: "Are these tools made for US users?",
    answer: "Yes. Smart USA Tools is designed specifically for everyday life in the United States, including state-specific calculators.",
  },
  {
    question: "Can I use these tools on mobile?",
    answer: "Yes. The website is fully responsive and works on phones, tablets, and desktops.",
  },
];

const trustPoints = [
  { icon: Shield, title: "Free to use", desc: "No paywalls for basic calculators and generators." },
  { icon: MapPin, title: "Built for US users", desc: "State tools and guides tailored to life in the USA." },
  { icon: Zap, title: "Simple and fast", desc: "Clean interfaces that load quickly and work instantly." },
  { icon: Smartphone, title: "Mobile friendly", desc: "Use any tool on your phone, tablet, or computer." },
  { icon: UserCheck, title: "No signup required", desc: "Start calculating immediately — no account needed." },
  { icon: FileCheck, title: "Clear disclaimers", desc: "Honest estimates with transparent limitations noted." },
];

export default function HomePage() {
  const popularTools = popularToolSlugs
    .map((slug) => tools.find((t) => t.slug === slug))
    .filter(Boolean);

  const siteUrl = getSiteUrl();

  const orgSchema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "Smart USA Tools",
    url: siteUrl,
    description: "Free calculators, generators, and simple guides for everyday life in the USA.",
    potentialAction: {
      "@type": "SearchAction",
      target: `${siteUrl}/tools?q={search_term_string}`,
      "query-input": "required name=search_term_string",
    },
  };

  return (
    <>
      <JsonLd data={orgSchema} />
      <HeroSection />

      <section className="section-padding bg-white">
        <div className="container-main">
          <div className="mb-10 text-center">
            <h2 className="text-2xl font-bold text-text sm:text-3xl">Popular Tools</h2>
            <p className="mt-3 text-text-body">Most-used calculators and generators</p>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {popularTools.map((tool) => (
              <ToolCard key={tool!.id} tool={tool!} />
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding bg-surface-alt">
        <div className="container-main">
          <div className="mb-10 text-center">
            <h2 className="text-2xl font-bold text-text sm:text-3xl">Browse by Category</h2>
            <p className="mt-3 text-text-body">Find the right tool for your needs</p>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {categories.map((cat) => (
              <CategoryCard key={cat.id} category={cat} />
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="container-main">
          <div className="mb-10 text-center">
            <h2 className="text-2xl font-bold text-text sm:text-3xl">Why Use Smart USA Tools</h2>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {trustPoints.map((point, index) => {
              const accent = categoryCardAccents[index];
              return (
                <div
                  key={point.title}
                  className={cn(
                    "card-vibrant card-interactive relative overflow-hidden p-6 text-center",
                    accent.glow
                  )}
                >
                  <div
                    className={cn("absolute inset-x-0 top-0 h-1 bg-gradient-to-r", accent.bar)}
                    aria-hidden
                  />
                  <div
                    className={cn(
                      "mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br text-white shadow-lg",
                      accent.icon
                    )}
                  >
                    <point.icon className="h-6 w-6" aria-hidden />
                  </div>
                  <h3 className="font-semibold text-text">{point.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-text-body">{point.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section-padding bg-surface-alt">
        <div className="container-main">
          <div className="card-vibrant card-interactive relative mx-auto max-w-3xl overflow-hidden p-8 text-center hover:shadow-violet-200/40 sm:p-10">
            <div
              className="absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r from-violet-500 via-purple-400 to-brand-500"
              aria-hidden
            />
            <span className="mb-3 inline-block rounded-full border border-violet-200 bg-gradient-to-r from-violet-50 to-brand-50 px-3 py-1 text-xs font-semibold text-violet-700">
              Featured Guide
            </span>
            <h2 className="text-2xl font-bold text-text">How to Build Credit in the US</h2>
            <p className="mt-4 leading-relaxed text-text-body">
              New to credit? Learn what credit scores mean, how to start building credit responsibly,
              and common mistakes to avoid — all in plain language for beginners.
            </p>
            <Button href="/guides/how-to-build-credit" className="mt-6">
              Read Guide
            </Button>
          </div>
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="container-main max-w-3xl">
          <FAQ items={homepageFaqs} title="Common Questions" />
        </div>
      </section>

      <section className="bg-brand-600 py-14 sm:py-16">
        <div className="container-main text-center">
          <h2 className="text-2xl font-bold text-white sm:text-3xl">Ready to get started?</h2>
          <p className="mt-3 text-brand-100">Explore all free tools for everyday life in the USA.</p>
          <Button
            href="/tools"
            variant="secondary"
            className="mt-8 bg-white text-brand-700 shadow-md hover:bg-brand-50 hover:shadow-lg"
          >
            Explore All Tools
          </Button>
        </div>
      </section>
    </>
  );
}
