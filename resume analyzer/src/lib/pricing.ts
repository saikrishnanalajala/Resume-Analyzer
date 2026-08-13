import { pricingRegions, type Plan, type PricingRegion } from "@/data/site";

export function formatPlanPrice(region: PricingRegion, amount: number): string {
  const { symbol, locale } = pricingRegions[region];
  return `${symbol}${amount.toLocaleString(locale)}`;
}

export function getPlanPrice(plan: Plan, region: PricingRegion): number {
  return plan.prices[region];
}
