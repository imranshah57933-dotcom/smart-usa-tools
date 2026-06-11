import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ToolLayout } from "@/components/ToolLayout";
import { tools, getToolBySlug } from "@/data/tools";
import { createMetadata } from "@/lib/seo";
import { TipCalculator } from "@/components/calculators/TipCalculator";
import { HourlyToSalaryCalculator } from "@/components/calculators/HourlyToSalaryCalculator";
import { LoanPaymentCalculator } from "@/components/calculators/LoanPaymentCalculator";
import { CarPaymentCalculator } from "@/components/calculators/CarPaymentCalculator";
import { CreditCardPayoffCalculator } from "@/components/calculators/CreditCardPayoffCalculator";
import { RentAffordabilityCalculator } from "@/components/calculators/RentAffordabilityCalculator";
import { DateCalculator } from "@/components/calculators/DateCalculator";
import { BudgetPlanner } from "@/components/calculators/BudgetPlanner";
import { MortgageCalculator } from "@/components/calculators/MortgageCalculator";
import { OvertimeCalculator } from "@/components/calculators/OvertimeCalculator";
import { SalesTaxCalculator } from "@/components/calculators/SalesTaxCalculator";
import { PaycheckCalculator } from "@/components/calculators/PaycheckCalculator";
import { StateTaxComparison } from "@/components/calculators/StateTaxComparison";
import { InflationCalculator } from "@/components/calculators/InflationCalculator";
import { InvoiceGenerator } from "@/components/calculators/InvoiceGenerator";
import { QRCodeGenerator } from "@/components/calculators/QRCodeGenerator";
import { CoverLetterGenerator } from "@/components/calculators/CoverLetterGenerator";
import { MotivationalLetterGenerator } from "@/components/calculators/MotivationalLetterGenerator";
import type { ComponentType } from "react";

const calculatorMap: Record<string, ComponentType> = {
  "tip-calculator": TipCalculator,
  "hourly-to-salary-calculator": HourlyToSalaryCalculator,
  "loan-payment-calculator": LoanPaymentCalculator,
  "car-payment-calculator": CarPaymentCalculator,
  "credit-card-payoff-calculator": CreditCardPayoffCalculator,
  "rent-affordability-calculator": RentAffordabilityCalculator,
  "date-calculator": DateCalculator,
  "budget-planner": BudgetPlanner,
  "mortgage-calculator": MortgageCalculator,
  "overtime-calculator": OvertimeCalculator,
  "sales-tax-calculator": SalesTaxCalculator,
  "paycheck-calculator": PaycheckCalculator,
  "state-tax-comparison": StateTaxComparison,
  "inflation-calculator": InflationCalculator,
  "invoice-generator": InvoiceGenerator,
  "qr-code-generator": QRCodeGenerator,
  "cover-letter-generator": CoverLetterGenerator,
  "motivational-letter-generator": MotivationalLetterGenerator,
};

const financeTools = new Set([
  "paycheck-calculator",
  "rent-affordability-calculator",
  "sales-tax-calculator",
  "loan-payment-calculator",
  "credit-card-payoff-calculator",
  "mortgage-calculator",
  "car-payment-calculator",
  "hourly-to-salary-calculator",
  "overtime-calculator",
  "inflation-calculator",
  "budget-planner",
  "state-tax-comparison",
]);

export function generateStaticParams() {
  return tools.map((tool) => ({ slug: tool.slug }));
}

interface ToolPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: ToolPageProps): Promise<Metadata> {
  const { slug } = await params;
  const tool = getToolBySlug(slug);
  if (!tool) return {};
  return createMetadata({
    title: tool.seoTitle,
    description: tool.seoDescription,
    path: tool.route,
  });
}

export default async function ToolPage({ params }: ToolPageProps) {
  const { slug } = await params;
  const tool = getToolBySlug(slug);
  if (!tool) notFound();

  const Calculator = calculatorMap[slug];
  if (!Calculator) notFound();

  return (
    <ToolLayout tool={tool} showFinanceDisclaimer={financeTools.has(slug)}>
      <Calculator />
    </ToolLayout>
  );
}
