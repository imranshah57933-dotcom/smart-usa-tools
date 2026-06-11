/**
 * Fallback currency list for UI when API is unavailable.
 * Primary source: GET /api/v1/calculators/currencies
 */
export interface CurrencyInfo {
  code: string;
  name: string;
  country: string;
  symbol: string;
  flag: string;
}

export const FALLBACK_CURRENCIES: CurrencyInfo[] = [
  { code: "USD", name: "United States Dollar", country: "United States", symbol: "$", flag: "🇺🇸" },
  { code: "EUR", name: "Euro", country: "Eurozone", symbol: "€", flag: "🇪🇺" },
  { code: "GBP", name: "British Pound", country: "United Kingdom", symbol: "£", flag: "🇬🇧" },
  { code: "PKR", name: "Pakistani Rupee", country: "Pakistan", symbol: "₨", flag: "🇵🇰" },
  { code: "INR", name: "Indian Rupee", country: "India", symbol: "₹", flag: "🇮🇳" },
  { code: "CAD", name: "Canadian Dollar", country: "Canada", symbol: "C$", flag: "🇨🇦" },
  { code: "AUD", name: "Australian Dollar", country: "Australia", symbol: "A$", flag: "🇦🇺" },
  { code: "AED", name: "UAE Dirham", country: "United Arab Emirates", symbol: "د.إ", flag: "🇦🇪" },
  { code: "SAR", name: "Saudi Riyal", country: "Saudi Arabia", symbol: "﷼", flag: "🇸🇦" },
  { code: "JPY", name: "Japanese Yen", country: "Japan", symbol: "¥", flag: "🇯🇵" },
  { code: "CNY", name: "Chinese Yuan", country: "China", symbol: "¥", flag: "🇨🇳" },
  { code: "CHF", name: "Swiss Franc", country: "Switzerland", symbol: "CHF", flag: "🇨🇭" },
  { code: "NZD", name: "New Zealand Dollar", country: "New Zealand", symbol: "NZ$", flag: "🇳🇿" },
  { code: "SGD", name: "Singapore Dollar", country: "Singapore", symbol: "S$", flag: "🇸🇬" },
  { code: "HKD", name: "Hong Kong Dollar", country: "Hong Kong", symbol: "HK$", flag: "🇭🇰" },
  { code: "MYR", name: "Malaysian Ringgit", country: "Malaysia", symbol: "RM", flag: "🇲🇾" },
  { code: "THB", name: "Thai Baht", country: "Thailand", symbol: "฿", flag: "🇹🇭" },
  { code: "TRY", name: "Turkish Lira", country: "Turkey", symbol: "₺", flag: "🇹🇷" },
  { code: "ZAR", name: "South African Rand", country: "South Africa", symbol: "R", flag: "🇿🇦" },
  { code: "BRL", name: "Brazilian Real", country: "Brazil", symbol: "R$", flag: "🇧🇷" },
  { code: "MXN", name: "Mexican Peso", country: "Mexico", symbol: "$", flag: "🇲🇽" },
  { code: "KRW", name: "South Korean Won", country: "South Korea", symbol: "₩", flag: "🇰🇷" },
  { code: "IDR", name: "Indonesian Rupiah", country: "Indonesia", symbol: "Rp", flag: "🇮🇩" },
  { code: "PHP", name: "Philippine Peso", country: "Philippines", symbol: "₱", flag: "🇵🇭" },
  { code: "BDT", name: "Bangladeshi Taka", country: "Bangladesh", symbol: "৳", flag: "🇧🇩" },
  { code: "LKR", name: "Sri Lankan Rupee", country: "Sri Lanka", symbol: "Rs", flag: "🇱🇰" },
  { code: "NPR", name: "Nepalese Rupee", country: "Nepal", symbol: "Rs", flag: "🇳🇵" },
  { code: "QAR", name: "Qatari Riyal", country: "Qatar", symbol: "﷼", flag: "🇶🇦" },
  { code: "KWD", name: "Kuwaiti Dinar", country: "Kuwait", symbol: "د.ك", flag: "🇰🇼" },
  { code: "EGP", name: "Egyptian Pound", country: "Egypt", symbol: "£", flag: "🇪🇬" },
  { code: "PLN", name: "Polish Złoty", country: "Poland", symbol: "zł", flag: "🇵🇱" },
  { code: "SEK", name: "Swedish Krona", country: "Sweden", symbol: "kr", flag: "🇸🇪" },
  { code: "NOK", name: "Norwegian Krone", country: "Norway", symbol: "kr", flag: "🇳🇴" },
  { code: "DKK", name: "Danish Krone", country: "Denmark", symbol: "kr", flag: "🇩🇰" },
  { code: "RUB", name: "Russian Ruble", country: "Russia", symbol: "₽", flag: "🇷🇺" },
  { code: "ILS", name: "Israeli New Shekel", country: "Israel", symbol: "₪", flag: "🇮🇱" },
  { code: "VND", name: "Vietnamese Đồng", country: "Vietnam", symbol: "₫", flag: "🇻🇳" },
  { code: "TWD", name: "New Taiwan Dollar", country: "Taiwan", symbol: "NT$", flag: "🇹🇼" },
];

export const POPULAR_CONVERSIONS = [
  { from: "USD", to: "EUR", label: "USD to EUR" },
  { from: "USD", to: "GBP", label: "USD to GBP" },
  { from: "USD", to: "CAD", label: "USD to CAD" },
  { from: "USD", to: "PKR", label: "USD to PKR" },
  { from: "USD", to: "INR", label: "USD to INR" },
  { from: "USD", to: "AED", label: "USD to AED" },
  { from: "EUR", to: "USD", label: "EUR to USD" },
  { from: "GBP", to: "USD", label: "GBP to USD" },
  { from: "CAD", to: "USD", label: "CAD to USD" },
  { from: "AUD", to: "USD", label: "AUD to USD" },
  { from: "SAR", to: "PKR", label: "SAR to PKR" },
  { from: "AED", to: "PKR", label: "AED to PKR" },
] as const;

export function formatCurrencyAmount(amount: number, currencyCode: string): string {
  try {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: currencyCode,
      minimumFractionDigits: 2,
      maximumFractionDigits: currencyCode === "JPY" || currencyCode === "KRW" ? 0 : 2,
    }).format(amount);
  } catch {
    return `${amount.toFixed(2)} ${currencyCode}`;
  }
}

export function formatRate(rate: number): string {
  return new Intl.NumberFormat("en-US", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 6,
  }).format(rate);
}
