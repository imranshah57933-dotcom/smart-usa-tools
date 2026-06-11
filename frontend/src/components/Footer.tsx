import Link from "next/link";

const footerLinks = [
  { href: "/tools", label: "Calculators" },
  { href: "/tools?category=business", label: "Business Tools" },
  { href: "/tools?category=career", label: "Career Tools" },
  { href: "/guides/how-to-build-credit", label: "Guides" },
  { href: "/privacy-policy", label: "Privacy Policy" },
  { href: "/terms", label: "Terms of Use" },
  { href: "/disclaimer", label: "Disclaimer" },
  { href: "/contact", label: "Contact" },
];

export function Footer() {
  return (
    <footer className="border-t border-border bg-white">
      <div className="container-main section-padding pb-8">
        <div className="rounded-2xl border border-border bg-surface-alt p-8 sm:p-10">
          <div className="mb-8 flex flex-col gap-6 sm:flex-row sm:items-start sm:justify-between">
            <div>
              <Link href="/" className="flex items-center gap-2 text-xl font-bold">
                <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-brand-600 text-sm font-bold text-white shadow-sm">
                  S
                </span>
                <span className="text-text">
                  Smart <span className="text-brand-600">USA</span> Tools
                </span>
              </Link>
              <p className="mt-3 max-w-md text-sm leading-relaxed text-text-muted">
                Free calculators, generators, and simple guides for everyday life in the USA.
              </p>
            </div>
          </div>

          <nav
            className="grid grid-cols-2 gap-x-6 gap-y-3 sm:grid-cols-4"
            aria-label="Footer navigation"
          >
            {footerLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-sm text-text-muted transition-colors hover:text-brand-600"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="mt-8 border-t border-border pt-6 text-center text-sm text-text-muted">
            © 2026 Smart USA Tools. All rights reserved.
          </div>
        </div>
      </div>
    </footer>
  );
}
