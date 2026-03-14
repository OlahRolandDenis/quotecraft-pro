import { useTranslation } from "react-i18next";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Check, ArrowRight } from "lucide-react";

const planKeys = ["free", "pro", "business"];


const PricingPreview = () => {
  const { t } = useTranslation();

  const plans = planKeys.map((key) => ({
    key,
    name: t(`landing.pricingPreview.${key === "free" ? "free" : key === "pro" ? "pro" : "business"}.cta`),
    price: key === "free" ? "0" : key === "pro" ? "9" : "29",
    period: key !== "free" ? t("pricing.monthly") : undefined,
    description: t(`landing.pricingPreview.${key}.desc`),
    features: [
      t(`landing.pricingPreview.${key}.f1`),
      t(`landing.pricingPreview.${key}.f2`),
      t(`landing.pricingPreview.${key}.f3`),
      t(`landing.pricingPreview.${key}.f4`),
      ...(key !== "free" ? [t(`landing.pricingPreview.${key}.f5`)] : []),
      ...(key === "pro" ? [t(`landing.pricingPreview.${key}.f6`)] : []),
    ],
    cta: t(`landing.pricingPreview.${key}.cta`),
    popular: key === "pro",
  }));

  return (
    <section id="pricing" className="py-20 lg:py-32 bg-secondary/30">
      <div className="section-container">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">
            {t("landing.pricingPreview.title")}
          </h2>
          <p className="text-lg text-muted-foreground">
            {t("landing.pricingPreview.subtitle")}
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6 lg:gap-8 max-w-5xl mx-auto">
          {plans.map((plan) => (
            <div
              key={plan.key}
              className={`relative rounded-2xl p-6 lg:p-8 ${
                plan.popular
                  ? "bg-primary text-primary-foreground ring-2 ring-primary shadow-xl scale-105"
                  : "bg-card border border-border"
              }`}
            >
              {plan.popular && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-1 bg-accent text-accent-foreground text-sm font-medium rounded-full">
                  {t("landing.pricingPreview.popular")}
                </div>
              )}

              <div className="mb-6">
                <h3 className={`text-lg font-semibold mb-2 ${plan.popular ? "text-primary-foreground" : "text-foreground"}`}>
                  {plan.key === "free" ? "Free" : plan.key === "pro" ? "Pro" : "Business"}
                </h3>
                <div className="flex items-baseline gap-1">
                  <span className={`text-4xl font-bold ${plan.popular ? "text-primary-foreground" : "text-foreground"}`}>
                    €{plan.price}
                  </span>
                  {plan.period && (
                    <span className={plan.popular ? "text-primary-foreground/70" : "text-muted-foreground"}>
                      {plan.period}
                    </span>
                  )}
                </div>
                <p className={`mt-2 text-sm ${plan.popular ? "text-primary-foreground/80" : "text-muted-foreground"}`}>
                  {plan.description}
                </p>
              </div>

              <ul className="space-y-3 mb-8">
                {plan.features.map((feature, idx) => (
                  <li key={idx} className="flex items-center gap-3 text-sm">
                    <Check className={`w-5 h-5 flex-shrink-0 ${plan.popular ? "text-accent" : "text-success"}`} />
                    <span className={plan.popular ? "text-primary-foreground/90" : "text-foreground"}>
                      {feature}
                    </span>
                  </li>
                ))}
              </ul>

              <Link
  to={plan.key === "free" ? "/signup" : "/checkout"}
  state={plan.key !== "free" ? { plan: plan.key, price: plan.price } : undefined}
>
  <Button
    variant={plan.popular ? "accent" : "outline"}
    className={`w-full ${plan.popular ? "" : "border-border hover:bg-secondary"}`}
  >
    {plan.cta}
  </Button>
</Link>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <Link to="/pricing" className="inline-flex items-center gap-2 text-primary hover:text-primary/80 font-medium transition-colors">
            {t("landing.pricingPreview.seeAllPricing")}
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
};

export default PricingPreview;