import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { Button } from "@/components/ui/Button";
import { createMetadata } from "@/lib/seo";

export const metadata: Metadata = createMetadata({
  title: "About Smart USA Tools",
  description:
    "Learn about Smart USA Tools — free calculators, generators, and guides for everyday life in the United States.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <div className="container-main py-8 sm:py-12">
      <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "About" }]} />
      <header className="mb-10 max-w-3xl">
        <h1 className="text-3xl font-bold text-text sm:text-4xl">About Smart USA Tools</h1>
        <p className="mt-4 text-lg leading-relaxed text-text-body">
          Simple, free, easy-to-use calculators, generators, and guides for daily life in the United States.
        </p>
      </header>

      <div className="max-w-3xl space-y-6 leading-relaxed text-text-body">
        <p>
          Smart USA Tools was created to help people navigate everyday financial and practical decisions
          in the United States. Whether you&apos;re calculating your paycheck, figuring out how much rent
          you can afford, generating an invoice, or learning how to build credit, our tools are designed
          to be fast, accessible, and straightforward.
        </p>
        <p>
          We believe useful tools should be free and available to everyone — no signup walls, no
          complicated interfaces. Every calculator and generator on this site is built with clarity
          in mind, including honest disclaimers about what our estimates can and cannot tell you.
        </p>
        <h2 className="text-xl font-semibold text-text">What We Offer</h2>
        <ul className="list-disc space-y-2 pl-6">
          <li>Financial calculators for paychecks, loans, rent, taxes, and budgeting</li>
          <li>Business tools like invoice and QR code generators</li>
          <li>Career tools including cover letter and motivational letter generators</li>
          <li>Educational guides on topics like building credit in the US</li>
        </ul>
        <h2 className="text-xl font-semibold text-text">Our Commitment</h2>
        <p>
          We provide estimates and informational content only. Our tools are not a substitute for
          professional financial, tax, or legal advice. We are committed to transparency about
          limitations and continuously improving our offerings.
        </p>
      </div>

      <div className="mt-10">
        <Button href="/tools">Explore Our Tools</Button>
      </div>
    </div>
  );
}
