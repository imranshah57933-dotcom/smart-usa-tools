import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { createMetadata } from "@/lib/seo";

export const metadata: Metadata = createMetadata({
  title: "Privacy Policy",
  description: "Privacy Policy for Smart USA Tools. Learn how we collect, use, and protect your information.",
  path: "/privacy-policy",
});

export default function PrivacyPolicyPage() {
  return (
    <div className="container-main py-8 sm:py-12">
      <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Privacy Policy" }]} />
      <header className="mb-10 max-w-3xl">
        <h1 className="text-3xl font-bold text-text sm:text-4xl">Privacy Policy</h1>
        <p className="mt-2 text-sm text-text-muted">Last updated: June 2026</p>
      </header>

      <div className="prose-guide max-w-3xl space-y-6 text-text-muted leading-relaxed">
        <p>
          Smart USA Tools (&quot;we,&quot; &quot;us,&quot; or &quot;our&quot;) operates smartusatools.com. This Privacy Policy
          explains how we collect, use, and protect information when you visit our website.
        </p>

        <h2 className="text-xl font-semibold text-text">Information We Collect</h2>
        <p>We may collect the following types of information:</p>
        <ul className="list-disc space-y-2 pl-6">
          <li><strong>Usage data:</strong> Pages visited, time spent, browser type, device type, and referring URLs through analytics tools.</li>
          <li><strong>Cookies:</strong> Small data files stored on your device to remember preferences and support analytics and advertising.</li>
          <li><strong>Contact information:</strong> Name, email, and message content if you submit our contact form.</li>
          <li><strong>Tool inputs:</strong> Data you enter into calculators and generators is processed locally in your browser where possible and is not stored on our servers unless explicitly stated.</li>
        </ul>

        <h2 className="text-xl font-semibold text-text">How We Use Information</h2>
        <ul className="list-disc space-y-2 pl-6">
          <li>To operate and improve our website and tools</li>
          <li>To respond to contact form submissions</li>
          <li>To analyze traffic and usage patterns through analytics services</li>
          <li>To display relevant advertisements through advertising partners</li>
        </ul>

        <h2 className="text-xl font-semibold text-text">Cookies and Analytics</h2>
        <p>
          We use cookies and similar technologies to enhance your experience and understand how visitors
          use our site. Analytics services (such as Google Analytics) may collect anonymized usage data.
          You can control cookies through your browser settings.
        </p>

        <h2 className="text-xl font-semibold text-text">Advertising Partners</h2>
        <p>
          We may use third-party advertising partners, including Google AdSense, to serve ads on our
          website. These partners may use cookies and web beacons to collect information about your
          visits to this and other websites to provide targeted advertisements. Google&apos;s use of
          advertising cookies enables it and its partners to serve ads based on your visits. You may
          opt out of personalized advertising by visiting{" "}
          <a href="https://www.google.com/settings/ads" className="text-brand-600 hover:underline" target="_blank" rel="noopener noreferrer">
            Google Ads Settings
          </a>.
        </p>

        <h2 className="text-xl font-semibold text-text">Third-Party Links</h2>
        <p>
          Our website may contain links to third-party websites. We are not responsible for the privacy
          practices of those sites. We encourage you to review their privacy policies.
        </p>

        <h2 className="text-xl font-semibold text-text">Data You Enter Into Tools</h2>
        <p>
          Calculator and generator inputs are primarily processed in your browser. We do not claim to
          provide professional advice based on data you enter. Do not enter sensitive personal
          information unless necessary for the tool&apos;s function.
        </p>

        <h2 className="text-xl font-semibold text-text">No Professional Advice</h2>
        <p>
          Information on this website is for general informational purposes only and does not constitute
          financial, tax, legal, or professional advice.
        </p>

        <h2 className="text-xl font-semibold text-text">Children&apos;s Privacy</h2>
        <p>
          Our website is not directed at children under 13. We do not knowingly collect personal
          information from children.
        </p>

        <h2 className="text-xl font-semibold text-text">Changes to This Policy</h2>
        <p>
          We may update this Privacy Policy from time to time. Changes will be posted on this page
          with an updated date.
        </p>

        <h2 className="text-xl font-semibold text-text">Contact Us</h2>
        <p>
          For privacy-related questions, contact us at{" "}
          <a href="/contact" className="text-brand-600 hover:underline">our contact page</a>.
        </p>
      </div>
    </div>
  );
}
