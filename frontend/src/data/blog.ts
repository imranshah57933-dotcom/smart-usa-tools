export interface BlogPost {
  slug: string;
  title: string;
  excerpt: string;
  date: string;
  readTime: string;
  category: string;
}

export const blogPosts: BlogPost[] = [
  {
    slug: "how-to-build-credit-in-the-us",
    title: "How to Build Credit in the US",
    excerpt: "A beginner-friendly overview of credit scores, secured cards, and habits that help you build credit responsibly.",
    date: "June 1, 2026",
    readTime: "8 min read",
    category: "Finance",
  },
  {
    slug: "how-much-rent-can-i-afford",
    title: "How Much Rent Can I Afford?",
    excerpt: "Learn the 30% rule, how debt affects rent budgets, and tips for finding affordable housing in the US.",
    date: "May 28, 2026",
    readTime: "6 min read",
    category: "Housing",
  },
  {
    slug: "how-to-calculate-overtime-pay",
    title: "How to Calculate Overtime Pay",
    excerpt: "Understand federal overtime rules, the 1.5× rate, and how to estimate your weekly paycheck with extra hours.",
    date: "May 20, 2026",
    readTime: "5 min read",
    category: "Salary",
  },
  {
    slug: "how-to-create-a-professional-invoice",
    title: "How to Create a Professional Invoice",
    excerpt: "Essential elements of a business invoice, line items, tax, and best practices for freelancers.",
    date: "May 15, 2026",
    readTime: "7 min read",
    category: "Business",
  },
  {
    slug: "how-credit-card-payoff-works",
    title: "How Credit Card Payoff Works",
    excerpt: "Learn how minimum payments, APR, and payoff strategies affect your debt timeline and total interest.",
    date: "May 10, 2026",
    readTime: "6 min read",
    category: "Finance",
  },
];
