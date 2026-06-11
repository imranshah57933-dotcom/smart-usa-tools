import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { createMetadata } from "@/lib/seo";

export const metadata: Metadata = createMetadata({
  title: "Terms of Use",
  description: "Terms of Use for Smart USA Tools. Read the terms governing your use of our website and tools.",
  path: "/terms",
});

export default function TermsPage() {
  return (
    <div className="container-main py-8 sm:py-12">
      <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Terms of Use" }]} />
      <header className="mb-10 max-w-3xl">
        <h1 className="text-3xl font-bold text-text sm:text-4xl">Terms of Use</h1>
        <p className="mt-2 text-sm text-text-muted">Last updated: June 2026</p>
      </header>

      <div className="max-w-3xl space-y-6 text-text-muted leading-relaxed">
        <p>
          By accessing and using Smart USA Tools (smartusatools.com), you agree to these Terms of Use.
          If you do not agree, please do not use our website.
        </p>

        <h2 className="text-xl font-semibold text-text">Use of the Website</h2>
        <p>
          Smart USA Tools provides free calculators, generators, and informational guides for
          personal, non-commercial use. You may not reproduce, distribute, or create derivative works
          from our content without permission.
        </p>

        <h2 className="text-xl font-semibold text-text">No Professional Advice</h2>
        <p>
          All tools and content are provided for informational and estimation purposes only. Nothing on
          this website constitutes financial, tax, legal, investment, or professional advice. Always
          consult qualified professionals before making financial or legal decisions.
        </p>

        <h2 className="text-xl font-semibold text-text">Accuracy of Information</h2>
        <p>
          While we strive to provide helpful tools, we make no warranties about the accuracy,
          completeness, or reliability of any calculations, estimates, or content. Results may vary
          based on individual circumstances, jurisdiction, and changes in law or rates.
        </p>

        <h2 className="text-xl font-semibold text-text">Limitation of Liability</h2>
        <p>
          Smart USA Tools and its operators shall not be liable for any direct, indirect, incidental,
          or consequential damages arising from your use of the website or reliance on any information
          provided herein.
        </p>

        <h2 className="text-xl font-semibold text-text">Intellectual Property</h2>
        <p>
          All content, design, logos, and code on this website are the property of Smart USA Tools
          unless otherwise noted. Unauthorized use is prohibited.
        </p>

        <h2 className="text-xl font-semibold text-text">Third-Party Links and Advertising</h2>
        <p>
          Our website may contain links to third-party sites and display advertisements from third-party
          partners. We are not responsible for the content or practices of those third parties.
        </p>

        <h2 className="text-xl font-semibold text-text">Changes to Terms</h2>
        <p>
          We reserve the right to modify these Terms of Use at any time. Continued use of the website
          after changes constitutes acceptance of the updated terms.
        </p>

        <h2 className="text-xl font-semibold text-text">Governing Law</h2>
        <p>
          These terms are governed by the laws of the United States. Any disputes shall be resolved
          in accordance with applicable federal and state law.
        </p>

        <h2 className="text-xl font-semibold text-text">Contact</h2>
        <p>
          Questions about these terms? Visit our{" "}
          <a href="/contact" className="text-brand-600 hover:underline">contact page</a>.
        </p>
      </div>
    </div>
  );
}
