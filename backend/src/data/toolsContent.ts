import type { GuideContent, ToolContent } from "../types";

export const TOOLS_CONTENT: ToolContent[] = [
  { title: "Paycheck Calculator", slug: "paycheck-calculator", category: "tax-state", description: "Estimate your take-home pay by state with deductions.", route: "/tools/paycheck-calculator", status: "active", relatedTools: ["hourly-to-salary-calculator", "sales-tax-calculator", "state-tax-comparison"] },
  { title: "Rent Affordability Calculator", slug: "rent-affordability-calculator", category: "rent-home-car", description: "Find how much rent you can afford based on income.", route: "/tools/rent-affordability-calculator", status: "active", relatedTools: ["budget-planner", "mortgage-calculator"] },
  { title: "Currency Converter", slug: "currency-converter", category: "money-salary", description: "Convert between world currencies with estimated exchange rates.", route: "/tools/currency-converter", status: "active", relatedTools: ["tip-calculator", "sales-tax-calculator", "budget-planner"] },
  { title: "Tip Calculator", slug: "tip-calculator", category: "money-salary", description: "Calculate tip amount and split the bill easily.", route: "/tools/tip-calculator", status: "active" },
  { title: "Sales Tax Calculator", slug: "sales-tax-calculator", category: "tax-state", description: "Estimate sales tax by US state for any purchase.", route: "/tools/sales-tax-calculator", status: "active" },
  { title: "Loan Payment Calculator", slug: "loan-payment-calculator", category: "money-salary", description: "Calculate monthly loan payments and total interest.", route: "/tools/loan-payment-calculator", status: "active" },
  { title: "Credit Card Payoff Calculator", slug: "credit-card-payoff-calculator", category: "money-salary", description: "Estimate how long to pay off credit card debt.", route: "/tools/credit-card-payoff-calculator", status: "active" },
  { title: "Mortgage Estimate Calculator", slug: "mortgage-calculator", category: "rent-home-car", description: "Estimate monthly mortgage payments including PITI.", route: "/tools/mortgage-calculator", status: "active" },
  { title: "Car Payment Calculator", slug: "car-payment-calculator", category: "rent-home-car", description: "Estimate auto loan monthly payments and interest.", route: "/tools/car-payment-calculator", status: "active" },
  { title: "Hourly to Salary Calculator", slug: "hourly-to-salary-calculator", category: "money-salary", description: "Convert hourly wage to annual salary.", route: "/tools/hourly-to-salary-calculator", status: "active" },
  { title: "Overtime Calculator", slug: "overtime-calculator", category: "money-salary", description: "Calculate overtime pay at 1.5x or custom rate.", route: "/tools/overtime-calculator", status: "active" },
  { title: "Date Calculator", slug: "date-calculator", category: "money-salary", description: "Calculate days, weeks, and months between dates.", route: "/tools/date-calculator", status: "active" },
  { title: "Inflation Calculator", slug: "inflation-calculator", category: "money-salary", description: "See how inflation affects purchasing power over time.", route: "/tools/inflation-calculator", status: "active" },
  { title: "Budget Planner", slug: "budget-planner", category: "money-salary", description: "Plan monthly income and expenses at a glance.", route: "/tools/budget-planner", status: "active" },
  { title: "Invoice Generator", slug: "invoice-generator", category: "business", description: "Create professional invoices with line items.", route: "/tools/invoice-generator", status: "active" },
  { title: "QR Code Generator", slug: "qr-code-generator", category: "business", description: "Generate QR codes for URLs and text.", route: "/tools/qr-code-generator", status: "active" },
  { title: "Cover Letter Generator", slug: "cover-letter-generator", category: "career", description: "Draft a professional cover letter quickly.", route: "/tools/cover-letter-generator", status: "active" },
  { title: "Motivational Letter Generator", slug: "motivational-letter-generator", category: "career", description: "Draft motivational letters for school or programs.", route: "/tools/motivational-letter-generator", status: "active" },
  { title: "State Tax Comparison", slug: "state-tax-comparison", category: "tax-state", description: "Compare estimated state income tax between states.", route: "/tools/state-tax-comparison", status: "active" },
];

export const GUIDES_CONTENT: GuideContent[] = [
  {
    title: "How to Build Credit in the US",
    slug: "how-to-build-credit",
    description: "A beginner-friendly guide to understanding and building credit in the United States.",
    route: "/guides/how-to-build-credit",
    status: "active",
  },
];

export function getToolBySlug(slug: string): ToolContent | undefined {
  return TOOLS_CONTENT.find((t) => t.slug === slug);
}
