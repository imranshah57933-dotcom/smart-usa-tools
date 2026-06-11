import {
  Banknote,
  Home,
  Receipt,
  Briefcase,
  FileText,
  BookOpen,
  type LucideIcon,
} from "lucide-react";

export interface Category {
  id: string;
  name: string;
  description: string;
  icon: LucideIcon;
  href: string;
}

export const categories: Category[] = [
  {
    id: "money-salary",
    name: "Money & Salary",
    description: "Paycheck, hourly, overtime, and budget calculators.",
    icon: Banknote,
    href: "/tools?category=money-salary",
  },
  {
    id: "rent-home-car",
    name: "Rent, Home & Car",
    description: "Rent, mortgage, and auto payment tools.",
    icon: Home,
    href: "/tools?category=rent-home-car",
  },
  {
    id: "tax-state",
    name: "Tax & State Tools",
    description: "Sales tax, paycheck, and state comparison tools.",
    icon: Receipt,
    href: "/tools?category=tax-state",
  },
  {
    id: "business",
    name: "Business Tools",
    description: "Invoices, QR codes, and business utilities.",
    icon: Briefcase,
    href: "/tools?category=business",
  },
  {
    id: "career",
    name: "Career & Letters",
    description: "Cover letters and motivational letter generators.",
    icon: FileText,
    href: "/tools?category=career",
  },
  {
    id: "guides",
    name: "Daily Life Guides",
    description: "Simple guides for everyday life in the USA.",
    icon: BookOpen,
    href: "/guides/how-to-build-credit",
  },
];
