import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: {
    default: "Smart USA Tools — Free Calculators & Everyday Tools",
    template: "%s | Smart USA Tools",
  },
  description:
    "Free calculators, generators, and simple guides for everyday life in the USA. Paycheck, rent, tax, loan, and business tools.",
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "https://smartusatools.com"),
  icons: {
    icon: "/favicon.svg",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={inter.variable} data-scroll-behavior="smooth">
      <body className="flex min-h-screen flex-col">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
