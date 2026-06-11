import {
  Wallet,
  Home,
  Receipt,
  Percent,
  Calculator,
  CreditCard,
  House,
  Car,
  Clock,
  Timer,
  CalendarDays,
  TrendingUp,
  PieChart,
  FileText,
  QrCode,
  BriefcaseBusiness,
  PenLine,
  Map,
  Coins,
  type LucideIcon,
} from "lucide-react";

export type ToolCategory =
  | "money-salary"
  | "rent-home-car"
  | "tax-state"
  | "business"
  | "career";

export interface ToolFAQ {
  question: string;
  answer: string;
}

export interface Tool {
  id: string;
  title: string;
  slug: string;
  category: ToolCategory;
  categoryLabel: string;
  description: string;
  icon: LucideIcon;
  route: string;
  relatedTools: string[];
  seoTitle: string;
  seoDescription: string;
  intro: string;
  howItWorks: string;
  example: string;
  faqs: ToolFAQ[];
}

export const tools: Tool[] = [
  {
    id: "paycheck-calculator",
    title: "Paycheck Calculator",
    slug: "paycheck-calculator",
    category: "tax-state",
    categoryLabel: "Tax & State",
    description: "Estimate your take-home pay by state with deductions.",
    icon: Wallet,
    route: "/tools/paycheck-calculator",
    relatedTools: ["hourly-to-salary-calculator", "sales-tax-calculator", "state-tax-comparison"],
    seoTitle: "Free Paycheck Calculator by State",
    seoDescription: "Estimate your net paycheck by US state. Enter gross pay, filing status, and deductions for a quick take-home pay estimate.",
    intro: "Estimate your take-home pay based on gross income, pay frequency, filing status, and state. This tool is designed for US workers who want a quick paycheck preview before payday.",
    howItWorks: "A full paycheck estimate considers federal income tax, FICA (Social Security and Medicare), state income tax, and your pre-tax and post-tax deductions. Our backend tax engine will provide accurate estimates when connected.",
    example: "Example: $5,000 monthly gross in California, single filer, with $200 pre-tax 401(k) — estimated net pay will vary based on current tax tables and withholding rules.",
    faqs: [
      { question: "Is this paycheck calculator accurate?", answer: "This tool provides estimates only. Actual paychecks depend on your employer's withholding, local taxes, and personal circumstances." },
      { question: "Which states have income tax?", answer: "Most US states levy income tax, but rates and rules vary. Some states like Texas and Florida have no state income tax." },
      { question: "What are pre-tax deductions?", answer: "Pre-tax deductions like 401(k) contributions and health insurance premiums reduce taxable income before taxes are calculated." },
      { question: "How often should I check my paycheck?", answer: "Review your pay stub whenever your income, deductions, or tax situation changes." },
      { question: "Does this include local city tax?", answer: "Local taxes are not included in basic estimates. A full backend engine will support local withholding where applicable." },
    ],
  },
  {
    id: "rent-affordability-calculator",
    title: "Rent Affordability Calculator",
    slug: "rent-affordability-calculator",
    category: "rent-home-car",
    categoryLabel: "Rent & Home",
    description: "Find how much rent you can afford based on income.",
    icon: Home,
    route: "/tools/rent-affordability-calculator",
    relatedTools: ["budget-planner", "mortgage-calculator", "loan-payment-calculator"],
    seoTitle: "Free Rent Affordability Calculator",
    seoDescription: "Calculate how much rent you can afford based on monthly income, debt, and preferred rent-to-income ratio.",
    intro: "Determine a comfortable rent budget based on your monthly income and existing debt payments. Use the 30% rule or adjust to your preferred ratio.",
    howItWorks: "Multiply your gross monthly income by your preferred rent ratio (commonly 30%), then subtract a portion of monthly debt obligations to estimate an affordable rent range.",
    example: "With $5,000 monthly income and $300 in debt at a 30% ratio, suggested rent is approximately $1,470 per month.",
    faqs: [
      { question: "What is the 30% rent rule?", answer: "A common guideline suggesting you spend no more than 30% of gross monthly income on rent." },
      { question: "Should I include utilities?", answer: "Some renters budget rent and utilities together. Consider adding estimated utilities to your total housing cost." },
      { question: "Does debt affect rent affordability?", answer: "Yes. Higher monthly debt payments reduce the amount available for rent." },
      { question: "Is this official housing advice?", answer: "No. This is an estimate for planning purposes only." },
    ],
  },
  {
    id: "currency-converter",
    title: "Currency Converter",
    slug: "currency-converter",
    category: "money-salary",
    categoryLabel: "Money",
    description: "Convert between world currencies with estimated exchange rates.",
    icon: Coins,
    route: "/tools/currency-converter",
    relatedTools: [
      "tip-calculator",
      "sales-tax-calculator",
      "loan-payment-calculator",
      "budget-planner",
      "paycheck-calculator",
      "inflation-calculator",
    ],
    seoTitle: "Free Currency Converter",
    seoDescription:
      "Convert currencies quickly using a free currency converter with support for major world currencies. Get estimated exchange rates for USD, EUR, GBP, PKR, INR, CAD, AUD, AED, SAR, and more.",
    intro:
      "Convert money between major world currencies with a simple, fast, and mobile-friendly currency converter. Rates are estimates and may vary by provider, bank, card network, or exchange service.",
    howItWorks:
      "Enter the amount you want to convert, select your source currency and target currency, then click Convert. The result is calculated using available exchange rate data from our backend API.",
    example:
      "If 1 USD = 0.92 EUR, then 100 USD is estimated as 92 EUR. Actual rates change throughout the day based on market conditions, fees, and provider spreads.",
    faqs: [
      {
        question: "Is this currency converter free?",
        answer: "Yes. The currency converter is completely free to use with no signup required.",
      },
      {
        question: "Are the exchange rates live?",
        answer:
          "Rates may come from a live provider when configured, or from sample estimates for demonstration. Check the source label on your result for details.",
      },
      {
        question: "Why do banks show different rates?",
        answer:
          "Banks and exchange services apply their own spreads, fees, and margins. Retail rates often differ from mid-market rates shown by converters.",
      },
      {
        question: "Does this include transfer fees?",
        answer:
          "No. This tool shows estimated exchange amounts only. Wire fees, card fees, and service charges are not included.",
      },
      {
        question: "Can I convert USD to any currency?",
        answer:
          "The converter supports a wide range of ISO 4217 currencies. Select from the searchable dropdown to find your currency.",
      },
      {
        question: "How often are exchange rates updated?",
        answer:
          "When a live provider is connected, rates are cached and refreshed based on server settings. Sample mode uses static demo rates.",
      },
    ],
  },
  {
    id: "tip-calculator",
    title: "Tip Calculator",
    slug: "tip-calculator",
    category: "money-salary",
    categoryLabel: "Money",
    description: "Calculate tip amount and split the bill easily.",
    icon: Receipt,
    route: "/tools/tip-calculator",
    relatedTools: ["sales-tax-calculator", "budget-planner", "rent-affordability-calculator"],
    seoTitle: "Free Tip Calculator",
    seoDescription: "Calculate tip amount, total bill, and per-person share. Split restaurant bills quickly and easily.",
    intro: "Quickly calculate how much to tip at restaurants, bars, and services. Split the total among multiple people with one click.",
    howItWorks: "Multiply the bill amount by the tip percentage to get the tip. Add the tip to the bill for the total, then divide by the number of people for per-person amounts.",
    example: "A $80 bill with 20% tip for 4 people: $16 tip, $96 total, $24 per person.",
    faqs: [
      { question: "What is a standard tip in the US?", answer: "15–20% is common at sit-down restaurants. 18–20% is typical for good service." },
      { question: "Should I tip on tax?", answer: "Most people tip on the pre-tax subtotal, but tipping on the total including tax is also common." },
      { question: "How do I split a bill?", answer: "Enter the number of people and the calculator divides the total evenly." },
      { question: "Can I use this for delivery?", answer: "Yes. Enter the order total and choose an appropriate tip percentage." },
    ],
  },
  {
    id: "sales-tax-calculator",
    title: "Sales Tax Calculator",
    slug: "sales-tax-calculator",
    category: "tax-state",
    categoryLabel: "Tax & State",
    description: "Estimate sales tax by US state for any purchase.",
    icon: Percent,
    route: "/tools/sales-tax-calculator",
    relatedTools: ["paycheck-calculator", "car-payment-calculator", "state-tax-comparison"],
    seoTitle: "Free Sales Tax Calculator by State",
    seoDescription: "Estimate US sales tax by state. Enter purchase amount and optional local rate for a quick tax estimate.",
    intro: "Estimate sales tax on purchases across US states. Add an optional local tax rate for a more complete estimate.",
    howItWorks: "Sales tax is calculated by multiplying the purchase amount by the combined state and local tax rate. Rates vary by state, county, and city.",
    example: "A $100 purchase in California with a 7.25% demo state rate yields approximately $7.25 in tax and a $107.25 total.",
    faqs: [
      { question: "Are these sales tax rates official?", answer: "We use sample average state rates for demonstration. Local rates may apply and change over time." },
      { question: "Which states have no sales tax?", answer: "Alaska, Delaware, Montana, New Hampshire, and Oregon have no statewide sales tax, though local taxes may still apply." },
      { question: "Should I add local tax?", answer: "Yes, if you know your local rate. City and county taxes can significantly change the total." },
      { question: "Is this for business use?", answer: "Businesses should verify rates with official state and local tax authorities." },
    ],
  },
  {
    id: "loan-payment-calculator",
    title: "Loan Payment Calculator",
    slug: "loan-payment-calculator",
    category: "money-salary",
    categoryLabel: "Money",
    description: "Calculate monthly loan payments and total interest.",
    icon: Calculator,
    route: "/tools/loan-payment-calculator",
    relatedTools: ["car-payment-calculator", "mortgage-calculator", "credit-card-payoff-calculator"],
    seoTitle: "Free Loan Payment Calculator",
    seoDescription: "Calculate monthly loan payments, total interest, and total cost. Works for personal loans, auto loans, and more.",
    intro: "Estimate monthly payments for any fixed-rate loan. See total interest and overall cost over the loan term.",
    howItWorks: "Uses the standard amortization formula: M = P × [r(1+r)^n] / [(1+r)^n − 1], where P is principal, r is monthly interest rate, and n is number of payments.",
    example: "A $20,000 loan at 6% APR for 60 months results in approximately $386.66/month with about $3,200 in total interest.",
    faqs: [
      { question: "What is APR?", answer: "Annual Percentage Rate is the yearly interest rate charged on the loan." },
      { question: "Does this include fees?", answer: "No. Origination fees and other charges are not included in this basic estimate." },
      { question: "Can I use this for mortgages?", answer: "Yes, but our dedicated mortgage calculator includes property tax and insurance estimates." },
      { question: "What if my rate is 0%?", answer: "The calculator handles 0% interest by dividing principal evenly across payments." },
    ],
  },
  {
    id: "credit-card-payoff-calculator",
    title: "Credit Card Payoff Calculator",
    slug: "credit-card-payoff-calculator",
    category: "money-salary",
    categoryLabel: "Money",
    description: "Estimate how long to pay off credit card debt.",
    icon: CreditCard,
    route: "/tools/credit-card-payoff-calculator",
    relatedTools: ["loan-payment-calculator", "budget-planner", "rent-affordability-calculator"],
    seoTitle: "Free Credit Card Payoff Calculator",
    seoDescription: "Estimate credit card payoff time and total interest based on balance, APR, and monthly payment.",
    intro: "See how long it will take to pay off your credit card balance and how much interest you'll pay along the way.",
    howItWorks: "Each month, interest is added to the remaining balance and your payment is subtracted. The calculator iterates until the balance reaches zero or warns if payment is too low.",
    example: "A $5,000 balance at 22% APR with $200/month payments takes about 32 months and roughly $1,300 in interest.",
    faqs: [
      { question: "Why does it say my payment is too low?", answer: "If your payment doesn't cover monthly interest, the balance will never decrease." },
      { question: "Should I pay more than the minimum?", answer: "Paying more than the minimum significantly reduces payoff time and total interest." },
      { question: "Does this account for new charges?", answer: "No. This assumes you stop adding new charges to the card." },
      { question: "Is APR the same as interest rate?", answer: "For credit cards, APR generally reflects the yearly interest rate on carried balances." },
    ],
  },
  {
    id: "mortgage-calculator",
    title: "Mortgage Estimate Calculator",
    slug: "mortgage-calculator",
    category: "rent-home-car",
    categoryLabel: "Rent & Home",
    description: "Estimate monthly mortgage payments including PITI.",
    icon: House,
    route: "/tools/mortgage-calculator",
    relatedTools: ["rent-affordability-calculator", "loan-payment-calculator", "car-payment-calculator"],
    seoTitle: "Free Mortgage Estimate Calculator",
    seoDescription: "Estimate monthly mortgage payments including principal, interest, taxes, insurance, and HOA.",
    intro: "Get a quick estimate of your monthly housing payment including principal, interest, property tax, insurance, and HOA fees.",
    howItWorks: "Principal and interest are calculated using standard amortization. Property tax, insurance, and HOA are added as monthly amounts for a total housing payment estimate.",
    example: "A $350,000 home with $70,000 down, 6.5% rate, 30-year term, $4,200/year tax, and $1,200/year insurance yields an estimated monthly total around $2,400–$2,600.",
    faqs: [
      { question: "What is PITI?", answer: "Principal, Interest, Taxes, and Insurance — the core components of a monthly mortgage payment." },
      { question: "Does this include PMI?", answer: "Private mortgage insurance is not included. Add it separately if your down payment is under 20%." },
      { question: "Are property taxes accurate?", answer: "Tax rates vary widely. Use your local estimate or recent tax bill for better accuracy." },
      { question: "Is this a loan approval?", answer: "No. This is an estimate only. Contact lenders for official quotes." },
    ],
  },
  {
    id: "car-payment-calculator",
    title: "Car Payment Calculator",
    slug: "car-payment-calculator",
    category: "rent-home-car",
    categoryLabel: "Rent & Home",
    description: "Estimate auto loan monthly payments and interest.",
    icon: Car,
    route: "/tools/car-payment-calculator",
    relatedTools: ["loan-payment-calculator", "sales-tax-calculator", "budget-planner"],
    seoTitle: "Free Car Payment Calculator",
    seoDescription: "Estimate monthly car loan payments including down payment, trade-in, sales tax, and interest.",
    intro: "Calculate estimated monthly car payments factoring in price, down payment, trade-in value, sales tax, and loan terms.",
    howItWorks: "Sales tax is applied to the taxable amount, then down payment and trade-in reduce the loan principal. Standard amortization calculates the monthly payment.",
    example: "A $30,000 car with $3,000 down, $5,000 trade-in, 7% sales tax, 5.9% APR, and 60-month term yields an estimated payment around $450–$500/month.",
    faqs: [
      { question: "Is sales tax included?", answer: "Yes, if you enter a sales tax percentage. Rates vary by state and locality." },
      { question: "What about registration fees?", answer: "DMV and registration fees are not included in this estimate." },
      { question: "Can I finance taxes and fees?", answer: "Many dealers roll taxes into the loan. This calculator supports that approach." },
      { question: "Does trade-in reduce sales tax?", answer: "Trade-in tax treatment varies by state. This calculator uses a simplified model." },
    ],
  },
  {
    id: "hourly-to-salary-calculator",
    title: "Hourly to Salary Calculator",
    slug: "hourly-to-salary-calculator",
    category: "money-salary",
    categoryLabel: "Money",
    description: "Convert hourly wage to annual salary.",
    icon: Clock,
    route: "/tools/hourly-to-salary-calculator",
    relatedTools: ["paycheck-calculator", "overtime-calculator", "budget-planner"],
    seoTitle: "Free Hourly to Salary Calculator",
    seoDescription: "Convert hourly pay to weekly, monthly, and annual salary estimates.",
    intro: "Convert your hourly wage to weekly, monthly, and annual salary figures. Useful for comparing job offers and budgeting.",
    howItWorks: "Weekly pay = hourly rate × hours per week. Annual salary = weekly pay × weeks per year. Monthly estimate = annual ÷ 12.",
    example: "$25/hour × 40 hours/week × 52 weeks = $52,000 annual salary, or about $4,333/month.",
    faqs: [
      { question: "How many work weeks per year?", answer: "52 is standard. Some use 50 to account for unpaid time off." },
      { question: "Is this gross or net?", answer: "This shows gross (pre-tax) income before deductions." },
      { question: "Does this include overtime?", answer: "No. Use our overtime calculator for jobs with extra hours." },
      { question: "Can part-time workers use this?", answer: "Yes. Enter your actual hours per week." },
    ],
  },
  {
    id: "overtime-calculator",
    title: "Overtime Calculator",
    slug: "overtime-calculator",
    category: "money-salary",
    categoryLabel: "Money",
    description: "Calculate overtime pay at 1.5x or custom rate.",
    icon: Timer,
    route: "/tools/overtime-calculator",
    relatedTools: ["hourly-to-salary-calculator", "paycheck-calculator", "budget-planner"],
    seoTitle: "Free Overtime Pay Calculator",
    seoDescription: "Calculate overtime pay based on hourly rate, regular hours, and overtime hours at 1.5x or custom multiplier.",
    intro: "Calculate your total pay when working overtime hours. Supports the standard 1.5× rate or a custom multiplier.",
    howItWorks: "Regular pay = hourly rate × regular hours. Overtime pay = hourly rate × overtime multiplier × overtime hours. Total = regular + overtime.",
    example: "$20/hour with 40 regular hours and 10 overtime hours at 1.5×: $800 regular + $300 overtime = $1,100 total.",
    faqs: [
      { question: "What is the federal overtime rate?", answer: "Under federal law, non-exempt employees typically earn 1.5× their regular rate for hours over 40 per week." },
      { question: "Are all workers eligible for overtime?", answer: "No. Salaried exempt employees may not receive overtime. Rules vary by role and state." },
      { question: "Can I change the multiplier?", answer: "Yes. Some employers or contracts use different overtime rates." },
      { question: "Does this include double time?", answer: "Set the multiplier to 2.0 for double-time calculations." },
    ],
  },
  {
    id: "date-calculator",
    title: "Date Calculator",
    slug: "date-calculator",
    category: "money-salary",
    categoryLabel: "Daily Life",
    description: "Calculate days, weeks, and months between dates.",
    icon: CalendarDays,
    route: "/tools/date-calculator",
    relatedTools: ["budget-planner", "loan-payment-calculator", "inflation-calculator"],
    seoTitle: "Free Date Calculator",
    seoDescription: "Calculate the number of days, weeks, and months between two dates.",
    intro: "Find the exact number of days between two dates, plus week and month estimates for planning deadlines and timelines.",
    howItWorks: "The calculator computes the absolute difference in days between two dates, then converts to weeks (÷7) and approximate months (÷30.44).",
    example: "From January 1, 2026 to June 11, 2026 is 161 days, about 23 weeks, or roughly 5.3 months.",
    faqs: [
      { question: "Does order of dates matter?", answer: "No. The calculator uses the absolute difference regardless of which date is first." },
      { question: "Are months exact?", answer: "Months are approximate (average days per month). For exact month counts, count calendar months manually." },
      { question: "Does this include the end date?", answer: "This counts the difference between dates, not inclusive day counting." },
      { question: "Can I calculate future dates?", answer: "Yes. Enter any start and end date." },
    ],
  },
  {
    id: "inflation-calculator",
    title: "Inflation Calculator",
    slug: "inflation-calculator",
    category: "money-salary",
    categoryLabel: "Money",
    description: "See how inflation affects purchasing power over time.",
    icon: TrendingUp,
    route: "/tools/inflation-calculator",
    relatedTools: ["budget-planner", "hourly-to-salary-calculator", "loan-payment-calculator"],
    seoTitle: "Free Inflation Calculator",
    seoDescription: "Estimate how inflation affects dollar value between years using CPI data.",
    intro: "Understand how inflation changes the value of money over time. Compare purchasing power between different years.",
    howItWorks: "Inflation adjustment uses Consumer Price Index (CPI) data to convert dollar amounts from one year to equivalent value in another year.",
    example: "$100 in 2010 adjusted to 2024 purchasing power would be significantly higher due to cumulative inflation.",
    faqs: [
      { question: "What data source is used?", answer: "Official CPI data from a backend API will power accurate calculations when connected." },
      { question: "Is this investment advice?", answer: "No. This tool shows historical inflation impact for informational purposes." },
      { question: "Can I project future inflation?", answer: "Future projections require assumptions. This tool focuses on historical CPI adjustment." },
      { question: "Why are results placeholder?", answer: "Accurate CPI data requires a backend API connection currently in development." },
    ],
  },
  {
    id: "budget-planner",
    title: "Budget Planner",
    slug: "budget-planner",
    category: "money-salary",
    categoryLabel: "Money",
    description: "Plan monthly income and expenses at a glance.",
    icon: PieChart,
    route: "/tools/budget-planner",
    relatedTools: ["rent-affordability-calculator", "credit-card-payoff-calculator", "loan-payment-calculator"],
    seoTitle: "Free Budget Planner",
    seoDescription: "Plan your monthly budget with income and expense categories. See remaining balance and savings rate.",
    intro: "Organize your monthly income and expenses in one place. See what's left over and track your savings rate.",
    howItWorks: "Add all monthly expense categories and subtract from income. Remaining balance shows surplus or deficit. Savings rate = savings ÷ income × 100.",
    example: "$5,000 income with $2,800 total expenses leaves $2,200 remaining. If $500 goes to savings, savings rate is 10%.",
    faqs: [
      { question: "Should I use gross or net income?", answer: "Net (take-home) income gives a more accurate budget. Gross works for high-level planning." },
      { question: "What categories should I include?", answer: "Include all regular monthly expenses: housing, utilities, food, transport, debt, and savings." },
      { question: "How much should I save?", answer: "Common guidelines suggest 10–20% of income, but this depends on your goals." },
      { question: "Can I export my budget?", answer: "Export features may be added in a future update." },
    ],
  },
  {
    id: "invoice-generator",
    title: "Invoice Generator",
    slug: "invoice-generator",
    category: "business",
    categoryLabel: "Business",
    description: "Create professional invoices with line items.",
    icon: FileText,
    route: "/tools/invoice-generator",
    relatedTools: ["qr-code-generator", "cover-letter-generator", "budget-planner"],
    seoTitle: "Free Invoice Generator",
    seoDescription: "Create professional invoices with line items, tax, and totals. Preview and print your invoice.",
    intro: "Build clean, professional invoices for freelancers and small businesses. Add line items, tax, and notes with a live preview.",
    howItWorks: "Enter business and client details, add line items with quantity and price. Subtotal, tax, and total are calculated automatically.",
    example: "Three line items totaling $1,500 with 8% tax yields a $1,620 invoice total.",
    faqs: [
      { question: "Can I download as PDF?", answer: "PDF download will be available when backend export is connected. Use print for now." },
      { question: "Is my invoice data stored?", answer: "No. All data stays in your browser during this session." },
      { question: "Can I add my logo?", answer: "Logo upload may be added in a future version." },
      { question: "Are these invoices legally binding?", answer: "Invoices are documents you create. Ensure they meet your business and legal requirements." },
    ],
  },
  {
    id: "qr-code-generator",
    title: "QR Code Generator",
    slug: "qr-code-generator",
    category: "business",
    categoryLabel: "Business",
    description: "Generate QR codes for URLs and text.",
    icon: QrCode,
    route: "/tools/qr-code-generator",
    relatedTools: ["invoice-generator", "cover-letter-generator", "motivational-letter-generator"],
    seoTitle: "Free QR Code Generator",
    seoDescription: "Generate QR codes for URLs, text, and contact info. Download or share instantly.",
    intro: "Create QR codes for websites, text, or contact information. Generate instantly in your browser.",
    howItWorks: "Enter text or a URL and the generator creates a scannable QR code image using standard encoding.",
    example: "Enter https://example.com to generate a QR code that links to that URL when scanned.",
    faqs: [
      { question: "Are QR codes stored on a server?", answer: "No. Codes are generated client-side in your browser." },
      { question: "Can I download the QR code?", answer: "Right-click or use the download button to save the image." },
      { question: "What can I encode?", answer: "URLs, plain text, phone numbers, and other standard QR content types." },
      { question: "Do QR codes expire?", answer: "Static QR codes do not expire. The linked content must remain available." },
    ],
  },
  {
    id: "cover-letter-generator",
    title: "Cover Letter Generator",
    slug: "cover-letter-generator",
    category: "career",
    categoryLabel: "Career",
    description: "Draft a professional cover letter quickly.",
    icon: BriefcaseBusiness,
    route: "/tools/cover-letter-generator",
    relatedTools: ["motivational-letter-generator", "invoice-generator", "qr-code-generator"],
    seoTitle: "Free Cover Letter Generator",
    seoDescription: "Generate a professional cover letter draft based on your experience, skills, and target job.",
    intro: "Create a polished cover letter draft tailored to your job application. Customize tone and highlight your skills.",
    howItWorks: "Fill in your details and the generator creates a structured cover letter with introduction, skills paragraph, and closing using your inputs.",
    example: "A software developer applying to Acme Corp with mid-level experience gets a professional three-paragraph draft.",
    faqs: [
      { question: "Should I edit the generated letter?", answer: "Always review and personalize generated content before submitting." },
      { question: "Is this ATS-friendly?", answer: "Plain text format works with most ATS systems. Avoid complex formatting." },
      { question: "Can I copy the letter?", answer: "Yes. Use the copy button to paste into your application." },
      { question: "Does this guarantee an interview?", answer: "No. A cover letter is one part of your application." },
    ],
  },
  {
    id: "motivational-letter-generator",
    title: "Motivational Letter Generator",
    slug: "motivational-letter-generator",
    category: "career",
    categoryLabel: "Career",
    description: "Draft motivational letters for school or programs.",
    icon: PenLine,
    route: "/tools/motivational-letter-generator",
    relatedTools: ["cover-letter-generator", "invoice-generator", "qr-code-generator"],
    seoTitle: "Free Motivational Letter Generator",
    seoDescription: "Generate motivational letter drafts for university, scholarship, or program applications.",
    intro: "Create a compelling motivational letter for university admissions, scholarships, or professional programs.",
    howItWorks: "Provide your background, goals, and purpose. The generator creates a structured letter with introduction, background, goals, and closing.",
    example: "A student applying for a business program with leadership goals receives a tailored motivational letter draft.",
    faqs: [
      { question: "What's the difference from a cover letter?", answer: "Motivational letters focus on personal goals and fit for programs, not job-specific skills." },
      { question: "Should I personalize it?", answer: "Yes. Add specific details about the institution and your unique experiences." },
      { question: "What tone options are available?", answer: "Choose from professional, enthusiastic, or formal tones." },
      { question: "Is this accepted by universities?", answer: "Use as a starting draft. Always review against specific application requirements." },
    ],
  },
  {
    id: "state-tax-comparison",
    title: "State Tax Comparison",
    slug: "state-tax-comparison",
    category: "tax-state",
    categoryLabel: "Tax & State",
    description: "Compare estimated state income tax between states.",
    icon: Map,
    route: "/tools/state-tax-comparison",
    relatedTools: ["paycheck-calculator", "sales-tax-calculator", "hourly-to-salary-calculator"],
    seoTitle: "Free State Tax Comparison Tool",
    seoDescription: "Compare estimated state income tax between two US states based on income and filing status.",
    intro: "Compare estimated state income tax between two states to help with relocation or job offer decisions.",
    howItWorks: "State tax comparison applies each state's tax brackets and rules to your income and filing status. Accurate results require a backend tax engine.",
    example: "Comparing $80,000 income as a single filer in Texas vs. California shows different state tax obligations.",
    faqs: [
      { question: "Does this include federal tax?", answer: "No. This tool compares state income tax only." },
      { question: "Are local taxes included?", answer: "City and county income taxes are not included in basic comparisons." },
      { question: "Can I compare more than two states?", answer: "Currently two states at a time. Run multiple comparisons as needed." },
      { question: "Is this relocation advice?", answer: "No. Use for rough estimates and consult a tax professional for decisions." },
    ],
  },
];

export const categoryLabels: Record<ToolCategory, string> = {
  "money-salary": "Money & Salary",
  "rent-home-car": "Rent, Home & Car",
  "tax-state": "Tax & State",
  business: "Business Tools",
  career: "Career & Letters",
};

export function getToolBySlug(slug: string): Tool | undefined {
  return tools.find((t) => t.slug === slug);
}

export function getRelatedTools(slugs: string[]): Tool[] {
  return slugs
    .map((slug) => tools.find((t) => t.slug === slug))
    .filter((t): t is Tool => t !== undefined);
}

export function getToolsByCategory(category: ToolCategory): Tool[] {
  return tools.filter((t) => t.category === category);
}

export const popularToolSlugs = [
  "paycheck-calculator",
  "rent-affordability-calculator",
  "sales-tax-calculator",
  "car-payment-calculator",
  "credit-card-payoff-calculator",
  "invoice-generator",
];

export const heroQuickLinks = [
  "paycheck-calculator",
  "rent-affordability-calculator",
  "sales-tax-calculator",
  "invoice-generator",
  "cover-letter-generator",
];
