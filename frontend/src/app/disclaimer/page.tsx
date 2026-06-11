import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { DisclaimerBox } from "@/components/DisclaimerBox";
import { createMetadata } from "@/lib/seo";

export const metadata: Metadata = createMetadata({
  title: "Disclaimer",
  description: "Important disclaimer for Smart USA Tools. Our calculators and guides are for informational purposes only.",
  path: "/disclaimer",
});

export default function DisclaimerPage() {
  return (
    <div className="container-main py-8 sm:py-12">
      <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Disclaimer" }]} />
      <header className="mb-10 max-w-3xl">
        <h1 className="text-3xl font-bold text-text sm:text-4xl">Disclaimer</h1>
        <p className="mt-2 text-sm text-text-muted">Last updated: June 2026</p>
      </header>

      <div className="max-w-3xl space-y-8">
        <DisclaimerBox>
          The tools, calculators, generators, and guides on Smart USA Tools are provided for
          informational and estimation purposes only. They are not intended to be and should not be
          construed as financial, tax, legal, investment, or medical advice.
        </DisclaimerBox>

        <div className="space-y-6 text-text-muted leading-relaxed">
          <section>
            <h2 className="mb-3 text-xl font-semibold text-text">Not Financial Advice</h2>
            <p>
              Calculator results are estimates based on simplified formulas and sample data. They do not
              account for all variables that affect real-world outcomes. Do not make financial decisions
              solely based on our tools. Consult a qualified financial advisor for personalized guidance.
            </p>
          </section>

          <section>
            <h2 className="mb-3 text-xl font-semibold text-text">Not Tax Advice</h2>
            <p>
              Tax calculators use demo rates and placeholder logic where a full tax engine is not yet
              connected. Federal, state, and local tax rules are complex and change frequently. Verify
              all tax information with the IRS, your state revenue department, or a licensed tax
              professional.
            </p>
          </section>

          <section>
            <h2 className="mb-3 text-xl font-semibold text-text">Not Legal Advice</h2>
            <p>
              Generated letters, guides, and informational content do not constitute legal advice.
              Consult an attorney for legal matters related to contracts, employment, housing, or
              immigration.
            </p>
          </section>

          <section>
            <h2 className="mb-3 text-xl font-semibold text-text">Not Medical Advice</h2>
            <p>
              Smart USA Tools does not provide medical or health advice. Any health-related content
              is excluded from our scope.
            </p>
          </section>

          <section>
            <h2 className="mb-3 text-xl font-semibold text-text">Verify With Official Sources</h2>
            <p>
              Users should verify all results with qualified professionals or official government
              sources before making decisions. We disclaim all liability for actions taken based on
              information from this website.
            </p>
          </section>

          <section>
            <h2 className="mb-3 text-xl font-semibold text-text">External Links</h2>
            <p>
              Links to third-party websites are provided for convenience. We do not endorse or assume
              responsibility for their content or practices.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
