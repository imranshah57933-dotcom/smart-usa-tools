import type { Metadata } from "next";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import { ToolLayout } from "@/components/ToolLayout";
import { CurrencyConverterClient } from "@/components/tools/CurrencyConverterClient";
import { getToolBySlug } from "@/data/tools";
import { createMetadata } from "@/lib/seo";

const CURRENCY_DISCLAIMER =
  "Currency exchange results are estimates for informational purposes only. Actual rates may vary by bank, card network, exchange provider, fees, spread, country, and transaction time. This is not financial advice.";

export const metadata: Metadata = createMetadata({
  title: "Free Currency Converter - Live Exchange Rate Calculator",
  description:
    "Convert currencies quickly using a free currency converter with support for major world currencies. Get estimated exchange rates for USD, EUR, GBP, PKR, INR, CAD, AUD, AED, SAR, and more.",
  path: "/tools/currency-converter",
});

function ConverterFallback() {
  return (
    <div className="card flex min-h-[200px] items-center justify-center p-8 text-text-muted">
      Loading currency converter...
    </div>
  );
}

export default function CurrencyConverterPage() {
  const tool = getToolBySlug("currency-converter");
  if (!tool) notFound();

  return (
    <ToolLayout tool={tool} disclaimerText={CURRENCY_DISCLAIMER}>
      <Suspense fallback={<ConverterFallback />}>
        <CurrencyConverterClient />
      </Suspense>
    </ToolLayout>
  );
}
