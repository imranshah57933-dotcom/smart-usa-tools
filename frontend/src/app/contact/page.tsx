import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { ContactForm } from "@/components/ContactForm";
import { createMetadata } from "@/lib/seo";
import { Mail, MessageSquare } from "lucide-react";

export const metadata: Metadata = createMetadata({
  title: "Contact Us",
  description: "Get in touch with Smart USA Tools. Send us your questions, feedback, or suggestions.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <div className="container-main py-8 sm:py-12">
      <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Contact" }]} />
      <header className="mb-10 max-w-3xl">
        <h1 className="text-3xl font-bold text-text sm:text-4xl">Contact Us</h1>
        <p className="mt-4 leading-relaxed text-text-body">
          Have a question, suggestion, or feedback? We&apos;d love to hear from you.
        </p>
      </header>

      <div className="grid gap-10 lg:grid-cols-3">
        <div className="space-y-6 lg:col-span-1">
          <div className="card p-6">
            <div className="icon-container-sm mb-4">
              <Mail className="h-5 w-5" aria-hidden />
            </div>
            <h2 className="font-semibold text-text">Email</h2>
            <p className="mt-1 text-sm text-text-body">contact@smartusatools.com</p>
          </div>
          <div className="card p-6">
            <div className="icon-container-sm mb-4">
              <MessageSquare className="h-5 w-5" aria-hidden />
            </div>
            <h2 className="font-semibold text-text">Response Time</h2>
            <p className="mt-1 text-sm text-text-body">
              We typically respond within 2–3 business days.
            </p>
          </div>
        </div>
        <div className="lg:col-span-2">
          <ContactForm />
        </div>
      </div>
    </div>
  );
}
