"use client";

import Link from "next/link";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import { Button } from "./ui/Button";
import { NavDropdown, MobileNavDropdown } from "./NavDropdown";
import { tools } from "@/data/tools";

const plainNavLinks = [
  { href: "/", label: "Home" },
  { href: "/guides/how-to-build-credit", label: "Guides" },
  { href: "/blog", label: "Blog" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

const calculatorTools = tools.filter(
  (t) =>
    t.category === "money-salary" ||
    t.category === "rent-home-car" ||
    t.category === "tax-state"
);

const businessTools = tools.filter((t) => t.category === "business");
const careerTools = tools.filter((t) => t.category === "career");

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);

  function closeMobile() {
    setMobileOpen(false);
  }

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-white/90 shadow-sm backdrop-blur-md">
      <div className="container-main flex h-16 items-center justify-between lg:h-[72px]">
        <Link href="/" className="flex items-center gap-2 text-lg font-bold sm:text-xl">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-brand-500 to-brand-700 text-sm font-bold text-white shadow-md shadow-brand-200">
            S
          </span>
          <span className="text-text">
            Smart <span className="text-brand-600">USA</span> Tools
          </span>
        </Link>

        <nav className="hidden items-center gap-0.5 lg:flex" aria-label="Main navigation">
          <Link
            href="/"
            className="rounded-lg px-3 py-2 text-sm font-medium text-text-muted transition-colors hover:bg-surface-alt hover:text-text"
          >
            Home
          </Link>

          <NavDropdown
            label="Calculators"
            href="/tools"
            items={calculatorTools}
            accentClass="bg-gradient-to-r from-brand-600 to-brand-500"
          />
          <NavDropdown
            label="Business Tools"
            href="/tools?category=business"
            items={businessTools}
            accentClass="bg-gradient-to-r from-amber-500 to-orange-500"
          />
          <NavDropdown
            label="Career Tools"
            href="/tools?category=career"
            items={careerTools}
            accentClass="bg-gradient-to-r from-rose-500 to-pink-500"
          />

          {plainNavLinks.slice(1).map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="rounded-lg px-3 py-2 text-sm font-medium text-text-muted transition-colors hover:bg-surface-alt hover:text-text"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="hidden lg:block">
          <Button href="/tools" size="sm">
            Explore Tools
          </Button>
        </div>

        <button
          type="button"
          className="rounded-xl p-2 text-text-muted transition-colors hover:bg-surface-alt lg:hidden"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {mobileOpen && (
        <nav
          className="border-t border-border bg-white px-4 py-4 shadow-sm lg:hidden"
          aria-label="Mobile navigation"
        >
          <div className="flex flex-col gap-2">
            <Link
              href="/"
              className="rounded-xl px-3 py-2.5 text-sm font-medium text-text transition-colors hover:bg-surface-alt"
              onClick={closeMobile}
            >
              Home
            </Link>

            <MobileNavDropdown
              label="Calculators"
              href="/tools"
              items={calculatorTools}
              onNavigate={closeMobile}
            />
            <MobileNavDropdown
              label="Business Tools"
              href="/tools?category=business"
              items={businessTools}
              onNavigate={closeMobile}
            />
            <MobileNavDropdown
              label="Career Tools"
              href="/tools?category=career"
              items={careerTools}
              onNavigate={closeMobile}
            />

            {plainNavLinks.slice(1).map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="rounded-xl px-3 py-2.5 text-sm font-medium text-text transition-colors hover:bg-surface-alt"
                onClick={closeMobile}
              >
                {link.label}
              </Link>
            ))}

            <Link
              href="/tools"
              onClick={closeMobile}
              className="mt-2 inline-flex w-full items-center justify-center rounded-xl bg-brand-600 px-5 py-2.5 text-sm font-medium text-white shadow-sm transition-all hover:bg-brand-700 hover:shadow-md"
            >
              Explore Tools
            </Link>
          </div>
        </nav>
      )}
    </header>
  );
}
