import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Check, ArrowRight } from "lucide-react";

const plans = [
  {
    name: "Free",
    price: "0",
    description: "Perfect pentru a testa aplicația",
    features: [
      "3 oferte pe lună",
      "1 template PDF",
      "Export PDF",
      "Date firmă & logo",
    ],
    cta: "Începe gratuit",
    popular: false,
  },
  {
    name: "Pro",
    price: "9",
    period: "/lună",
    description: "Pentru freelanceri activi",
    features: [
      "Oferte nelimitate",
      "Template-uri premium",
      "Fără watermark",
      "Salvare clienți",
      "Culori personalizate",
      "Duplicare oferte",
    ],
    cta: "Alege Pro",
    popular: true,
  },
  {
    name: "Business",
    price: "29",
    period: "/lună",
    description: "Pentru echipe și agenții",
    features: [
      "Toate din Pro",
      "Utilizatori multipli",
      "Status avansat oferte",
      "Rapoarte & statistici",
      "Suport prioritar",
    ],
    cta: "Contactează-ne",
    popular: false,
  },
];

const PricingPreview = () => {
  return (
    <section id="pricing" className="py-20 lg:py-32 bg-secondary/30">
      <div className="section-container">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">
            Prețuri simple și transparente
          </h2>
          <p className="text-lg text-muted-foreground">
            Începe gratuit și fă upgrade când ai nevoie de mai mult.
          </p>
        </div>

        {/* Pricing Cards */}
        <div className="grid md:grid-cols-3 gap-6 lg:gap-8 max-w-5xl mx-auto">
          {plans.map((plan) => (
            <div
              key={plan.name}
              className={`relative rounded-2xl p-6 lg:p-8 ${
                plan.popular
                  ? "bg-primary text-primary-foreground ring-2 ring-primary shadow-xl scale-105"
                  : "bg-card border border-border"
              }`}
            >
              {plan.popular && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-1 bg-accent text-accent-foreground text-sm font-medium rounded-full">
                  Popular
                </div>
              )}

              <div className="mb-6">
                <h3 className={`text-lg font-semibold mb-2 ${plan.popular ? "text-primary-foreground" : "text-foreground"}`}>
                  {plan.name}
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
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-center gap-3 text-sm">
                    <Check className={`w-5 h-5 flex-shrink-0 ${plan.popular ? "text-accent" : "text-success"}`} />
                    <span className={plan.popular ? "text-primary-foreground/90" : "text-foreground"}>
                      {feature}
                    </span>
                  </li>
                ))}
              </ul>

              <Link to="/signup">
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

        {/* Link to full pricing */}
        <div className="text-center mt-12">
          <Link to="/pricing" className="inline-flex items-center gap-2 text-primary hover:text-primary/80 font-medium transition-colors">
            Vezi toate detaliile despre prețuri
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
};

export default PricingPreview;
