import type { Metadata } from "next";
import { GuideLayout } from "@/components/GuideLayout";
import { FAQ } from "@/components/FAQ";
import { JsonLd } from "@/components/JsonLd";
import { createMetadata, getSiteUrl } from "@/lib/seo";

export const metadata: Metadata = createMetadata({
  title: "How to Build Credit in the US: Simple Beginner Guide",
  description:
    "Learn how to build credit in the United States. Understand credit scores, secured cards, utilization, and common mistakes to avoid.",
  path: "/guides/how-to-build-credit",
  ogType: "article",
});

const guideFaqs = [
  {
    question: "How long does it take to build credit?",
    answer: "Building a credit history typically takes several months of consistent activity. A solid credit score often develops over 1–2 years of responsible habits.",
  },
  {
    question: "Do I need a credit card to build credit?",
    answer: "A credit card is one common way, but credit-builder loans, authorized user status, and certain bill payments reported to bureaus can also help.",
  },
  {
    question: "What is a good credit utilization ratio?",
    answer: "Many experts suggest keeping utilization below 30%, and lower is generally better for your score.",
  },
  {
    question: "Will checking my credit score hurt it?",
    answer: "Checking your own score is a soft inquiry and does not affect your credit. Hard inquiries from loan applications can have a small temporary impact.",
  },
];

export default function BuildCreditGuidePage() {
  const siteUrl = getSiteUrl();

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: "How to Build Credit in the US: Simple Beginner Guide",
    description: "A beginner-friendly guide to understanding and building credit in the United States.",
    url: `${siteUrl}/guides/how-to-build-credit`,
    datePublished: "2026-06-01",
    dateModified: "2026-06-01",
    author: { "@type": "Organization", name: "Smart USA Tools" },
    publisher: { "@type": "Organization", name: "Smart USA Tools" },
  };

  return (
    <>
      <JsonLd data={articleSchema} />
      <GuideLayout
        title="How to Build Credit in the US: Simple Beginner Guide"
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Guides", href: "/guides/how-to-build-credit" },
          { label: "Build Credit" },
        ]}
      >
        <section>
          <h2 className="mb-3 text-xl font-semibold text-text">What Is Credit?</h2>
          <p>
            Credit is your ability to borrow money or access goods and services with the understanding
            that you&apos;ll pay later. In the US, lenders and landlords often review your credit history
            and credit score to decide whether to approve you and what terms to offer.
          </p>
          <p className="mt-3">
            Your credit report is a record of how you&apos;ve managed debt and bills over time. The three
            major credit bureaus — Equifax, Experian, and TransUnion — collect this information.
          </p>
        </section>

        <section>
          <h2 className="mb-3 text-xl font-semibold text-text">Why Your Credit Score Matters</h2>
          <p>
            A credit score is a number (typically 300–850) that summarizes your creditworthiness.
            Higher scores generally mean better access to loans, credit cards, apartments, and sometimes
            even job opportunities. Lower scores can mean higher interest rates or denied applications.
          </p>
          <p className="mt-3">
            Building good credit early can save you thousands of dollars over your lifetime through
            lower interest rates on mortgages, auto loans, and credit cards.
          </p>
        </section>

        <section>
          <h2 className="mb-3 text-xl font-semibold text-text">How to Start Building Credit</h2>
          <p>If you&apos;re new to credit, here are foundational steps:</p>
          <ul className="mt-3 list-disc space-y-2 pl-6">
            <li>Get a credit product designed for beginners (see secured cards below)</li>
            <li>Make every payment on time — payment history is the largest scoring factor</li>
            <li>Keep balances low relative to your credit limits</li>
            <li>Avoid applying for too many accounts at once</li>
            <li>Monitor your credit reports regularly for errors</li>
          </ul>
        </section>

        <section>
          <h2 className="mb-3 text-xl font-semibold text-text">Secured Credit Cards</h2>
          <p>
            A secured credit card requires a refundable security deposit that typically becomes your
            credit limit. They are commonly used by people with no credit history or those rebuilding
            credit. Used responsibly — small purchases paid in full each month — they can help
            establish a positive payment history.
          </p>
          <p className="mt-3">
            Compare options carefully: look at fees, deposit requirements, and whether the issuer
            reports to all three bureaus. This guide does not recommend any specific product.
          </p>
        </section>

        <section>
          <h2 className="mb-3 text-xl font-semibold text-text">Paying Bills on Time</h2>
          <p>
            Payment history accounts for roughly 35% of your FICO score. Set up autopay or calendar
            reminders for at least the minimum payment on every account. Even one late payment can
            significantly impact your score and stay on your report for years.
          </p>
        </section>

        <section>
          <h2 className="mb-3 text-xl font-semibold text-text">Credit Utilization</h2>
          <p>
            Credit utilization is the percentage of your available credit that you&apos;re using.
            If you have a $1,000 limit and a $300 balance, your utilization is 30%. Keeping this
            ratio low — ideally under 30%, and lower is better — signals responsible credit management.
          </p>
        </section>

        <section>
          <h2 className="mb-3 text-xl font-semibold text-text">Checking Your Credit Reports</h2>
          <p>
            You are entitled to a free credit report from each bureau annually at AnnualCreditReport.com.
            Review reports for errors, unfamiliar accounts, or signs of identity theft. Dispute inaccuracies
            promptly with the bureau and the furnisher of the information.
          </p>
        </section>

        <section>
          <h2 className="mb-3 text-xl font-semibold text-text">Common Mistakes to Avoid</h2>
          <ul className="list-disc space-y-2 pl-6">
            <li>Missing payments or paying late</li>
            <li>Maxing out credit cards</li>
            <li>Closing old accounts (can shorten credit history length)</li>
            <li>Applying for many cards in a short period</li>
            <li>Ignoring your credit reports</li>
            <li>Co-signing loans without understanding the risk</li>
          </ul>
        </section>

        <div className="mt-10">
          <FAQ items={guideFaqs} />
        </div>
      </GuideLayout>
    </>
  );
}
