import type { ToolCategory } from "@/data/tools";

export const toolCategoryAccents: Record<
  ToolCategory,
  {
    bar: string;
    icon: string;
    badge: string;
    glow: string;
    cardBg: string;
  }
> = {
  "money-salary": {
    bar: "from-brand-500 via-brand-400 to-accent-500",
    icon: "from-brand-500 to-brand-600",
    badge: "border-brand-200 bg-brand-100 text-brand-700",
    glow: "hover:shadow-lg hover:shadow-brand-200/40",
    cardBg: "from-white via-white to-brand-50/60",
  },
  "rent-home-car": {
    bar: "from-accent-500 via-teal-400 to-emerald-400",
    icon: "from-accent-500 to-accent-600",
    badge: "border-accent-100 bg-accent-50 text-accent-600",
    glow: "hover:shadow-lg hover:shadow-accent-100/60",
    cardBg: "from-white via-white to-accent-50/50",
  },
  "tax-state": {
    bar: "from-violet-500 via-purple-400 to-indigo-400",
    icon: "from-violet-500 to-violet-600",
    badge: "border-violet-200 bg-violet-50 text-violet-700",
    glow: "hover:shadow-lg hover:shadow-violet-200/40",
    cardBg: "from-white via-white to-violet-50/50",
  },
  business: {
    bar: "from-amber-500 via-orange-400 to-yellow-400",
    icon: "from-amber-500 to-orange-500",
    badge: "border-amber-200 bg-amber-50 text-amber-700",
    glow: "hover:shadow-lg hover:shadow-amber-200/40",
    cardBg: "from-white via-white to-amber-50/50",
  },
  career: {
    bar: "from-rose-500 via-pink-400 to-fuchsia-400",
    icon: "from-rose-500 to-rose-600",
    badge: "border-rose-200 bg-rose-50 text-rose-700",
    glow: "hover:shadow-lg hover:shadow-rose-200/40",
    cardBg: "from-white via-white to-rose-50/50",
  },
};

export const categoryCardAccents = [
  {
    bar: "from-brand-500 to-accent-500",
    icon: "from-brand-500 to-brand-600",
    cardBg: "from-white to-brand-50/70",
    glow: "hover:shadow-lg hover:shadow-brand-200/40",
  },
  {
    bar: "from-accent-500 to-emerald-400",
    icon: "from-accent-500 to-teal-500",
    cardBg: "from-white to-accent-50/70",
    glow: "hover:shadow-lg hover:shadow-accent-100/50",
  },
  {
    bar: "from-violet-500 to-indigo-400",
    icon: "from-violet-500 to-violet-600",
    cardBg: "from-white to-violet-50/70",
    glow: "hover:shadow-lg hover:shadow-violet-200/40",
  },
  {
    bar: "from-amber-500 to-orange-400",
    icon: "from-amber-500 to-orange-500",
    cardBg: "from-white to-amber-50/70",
    glow: "hover:shadow-lg hover:shadow-amber-200/40",
  },
  {
    bar: "from-rose-500 to-pink-400",
    icon: "from-rose-500 to-rose-600",
    cardBg: "from-white to-rose-50/70",
    glow: "hover:shadow-lg hover:shadow-rose-200/40",
  },
  {
    bar: "from-sky-500 to-cyan-400",
    icon: "from-sky-500 to-cyan-500",
    cardBg: "from-white to-sky-50/70",
    glow: "hover:shadow-lg hover:shadow-sky-200/40",
  },
];
