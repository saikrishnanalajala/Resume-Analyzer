import { useState } from "react";
import type { PricingRegion } from "@/data/site";

export function usePricingRegion() {
  const [region, setRegion] = useState<PricingRegion>("international");
  return { region, setRegion };
}
