import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { packageRecommendations, plans, type PricingRegion } from "@/data/site";
import { formatPlanPrice, getPlanPrice } from "@/lib/pricing";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

type PackageRecommendationProps = {
  region: PricingRegion;
};

export function PackageRecommendation({ region }: PackageRecommendationProps) {
  return (
    <section className="section-y bg-surface">
      <div className="container-page">
        <div className="text-center max-w-2xl mx-auto">
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight">
            Package <span className="text-gradient">Recommendation</span>
          </h2>
          <p className="mt-3 text-muted-foreground">
            Not sure which plan fits? Start with the package that matches where you are in your job search.
          </p>
        </div>
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {packageRecommendations.map((rec) => {
            const plan = plans.find((p) => p.id === rec.planId)!;
            const price = formatPlanPrice(region, getPlanPrice(plan, region));
            return (
              <Card
                key={rec.planId}
                className={cn(
                  "relative flex flex-col p-8 transition-all hover:-translate-y-1 hover:shadow-card",
                  plan.popular && "border-primary/30",
                )}
              >
                <div className="text-xs font-semibold uppercase tracking-widest text-primary">
                  {rec.audience}
                </div>
                <div className="mt-4 font-display text-xl font-bold">{plan.name}</div>
                <div className="mt-3 font-display text-3xl font-bold">{price}</div>
                <p className="mt-2 flex-1 text-sm text-muted-foreground">{plan.tagline}</p>
                <Button asChild variant="outline" className="mt-6 group">
                  <Link to="/contact">
                    Choose {plan.name}
                    <ArrowRight className="ml-1 h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                  </Link>
                </Button>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
