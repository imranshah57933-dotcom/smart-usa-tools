import type { Tool } from "@/data/tools";
import { getRelatedTools } from "@/data/tools";
import { getSiteUrl } from "@/lib/seo";
import { Breadcrumbs } from "./Breadcrumbs";
import { AdSlot } from "./AdSlot";
import { FAQ } from "./FAQ";
import { RelatedTools } from "./RelatedTools";
import { DisclaimerBox } from "./DisclaimerBox";
import { JsonLd } from "./JsonLd";
import { Button } from "./ui/Button";

interface ToolLayoutProps {
  tool: Tool;
  children: React.ReactNode;
  showFinanceDisclaimer?: boolean;
  disclaimerText?: string;
}

export function ToolLayout({
  tool,
  children,
  showFinanceDisclaimer = true,
  disclaimerText,
}: ToolLayoutProps) {
  const related = getRelatedTools(tool.relatedTools);
  const siteUrl = getSiteUrl();

  const webAppSchema = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: tool.title,
    description: tool.seoDescription,
    url: `${siteUrl}${tool.route}`,
    applicationCategory: "FinanceApplication",
    operatingSystem: "Any",
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "USD",
    },
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: tool.faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: siteUrl },
      { "@type": "ListItem", position: 2, name: "Tools", item: `${siteUrl}/tools` },
      {
        "@type": "ListItem",
        position: 3,
        name: tool.title,
        item: `${siteUrl}${tool.route}`,
      },
    ],
  };

  return (
    <>
      <JsonLd data={[webAppSchema, faqSchema, breadcrumbSchema]} />
      <div className="container-main py-8 sm:py-12">
        <Breadcrumbs
          items={[
            { label: "Home", href: "/" },
            { label: "Tools", href: "/tools" },
            { label: tool.title },
          ]}
        />

        <header className="mb-8 max-w-3xl">
          <h1 className="text-3xl font-bold text-text sm:text-4xl">{tool.seoTitle}</h1>
          <p className="mt-4 text-base leading-relaxed text-text-body">{tool.intro}</p>
          <p className="mt-3 inline-flex items-center rounded-full bg-surface-alt px-3 py-1 text-xs font-medium text-text-muted">
            Last updated: June 2026
          </p>
        </header>

        <AdSlot className="mb-8" />

        <div className="mb-8">{children}</div>

        <AdSlot className="mb-10" />

        <section className="mb-10 max-w-3xl">
          <h2 className="mb-4 text-2xl font-semibold text-text">How It Works</h2>
          <p className="leading-relaxed text-text-body">{tool.howItWorks}</p>
        </section>

        <section className="mb-10 max-w-3xl">
          <h2 className="mb-4 text-2xl font-semibold text-text">Example</h2>
          <div className="rounded-xl border border-border bg-surface-alt p-5 text-sm leading-relaxed text-text-body sm:p-6">
            {tool.example}
          </div>
        </section>

        {showFinanceDisclaimer && (
          <div className="mb-10 max-w-3xl">
            <DisclaimerBox>{disclaimerText}</DisclaimerBox>
          </div>
        )}

        <AdSlot className="mb-10" />

        <div className="mb-10">
          <FAQ items={tool.faqs} />
        </div>

        <RelatedTools tools={related} />

        <div className="mt-12 text-center">
          <Button href="/tools" variant="secondary">
            Explore More Tools
          </Button>
        </div>
      </div>
    </>
  );
}
