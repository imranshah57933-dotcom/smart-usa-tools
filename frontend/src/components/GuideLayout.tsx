import { Breadcrumbs, type BreadcrumbItem } from "./Breadcrumbs";
import { DisclaimerBox } from "./DisclaimerBox";

interface GuideLayoutProps {
  title: string;
  breadcrumbs: BreadcrumbItem[];
  children: React.ReactNode;
}

export function GuideLayout({ title, breadcrumbs, children }: GuideLayoutProps) {
  return (
    <article className="container-main py-8 sm:py-12">
      <Breadcrumbs items={breadcrumbs} />
      <header className="mb-8 max-w-3xl">
        <h1 className="text-3xl font-bold text-text sm:text-4xl">{title}</h1>
        <p className="mt-3 inline-flex items-center rounded-full bg-surface-alt px-3 py-1 text-xs font-medium text-text-muted">
          Last updated: June 2026
        </p>
      </header>
      <div className="prose-guide max-w-3xl space-y-8 text-text-body leading-relaxed">
        {children}
      </div>
      <div className="mt-10 max-w-3xl">
        <DisclaimerBox>
          This guide is for informational purposes only. It is not financial, tax, legal, or
          professional advice. Credit and financial decisions should be made based on your
          personal situation and consultation with qualified professionals.
        </DisclaimerBox>
      </div>
    </article>
  );
}
