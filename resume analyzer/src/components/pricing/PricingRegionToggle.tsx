import type { PricingRegion } from "@/data/site";
import { cn } from "@/lib/utils";

type PricingRegionToggleProps = {
  value: PricingRegion;
  onChange: (region: PricingRegion) => void;
};

const options: { value: PricingRegion; label: string }[] = [
  { value: "india", label: "🇮🇳 India (₹ INR)" },
  { value: "international", label: "🌍 International ($ USD)" },
];

export function PricingRegionToggle({ value, onChange }: PricingRegionToggleProps) {
  return (
    <div
      role="group"
      aria-label="Select pricing region"
      className="mx-auto flex w-full max-w-md flex-col gap-2 rounded-full bg-muted p-1 sm:max-w-lg sm:flex-row"
    >
      {options.map((option) => (
        <button
          key={option.value}
          type="button"
          aria-pressed={value === option.value}
          onClick={() => onChange(option.value)}
          className={cn(
            "flex-1 rounded-full px-4 py-2.5 text-sm font-medium transition-all",
            value === option.value
              ? "bg-background text-foreground shadow"
              : "text-muted-foreground hover:text-foreground",
          )}
        >
          {option.label}
        </button>
      ))}
    </div>
  );
}
