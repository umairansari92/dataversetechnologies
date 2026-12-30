// Illustrative prices for the sample software, independent of DataVerse service fees.
export const plans = [
  { name: "Starter", monthly: 10 },
  { name: "Pro", monthly: 25 },
  { name: "Business", monthly: 50 },
] as const;

export function dollars(amount: number) {
  return "$" + amount.toLocaleString("en-US", { maximumFractionDigits: 2 });
}
