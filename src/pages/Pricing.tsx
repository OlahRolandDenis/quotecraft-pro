// src/pages/Pricing.tsx
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { Button } from "@/components/ui/button";
import { Check, X, ArrowLeft } from "lucide-react";
import Navbar from "@/components/landing/Navbar";
import Footer from "@/components/landing/Footer";

const Pricing = () => {
  const { t } = useTranslation();

  const plans = [
    {
      key: "free",
      name: t("pricing.plans.free.name"),
      price: t("pricing.plans.free.price"),
      description: t("pricing.plans.free.description"),
      cta: t("pricing.plans.free.cta"),
      popular: false,
      planType: "free",
      features: [
        { name: t("pricing.features.offersPerMonth", { n: 3 }), included: true },
        { name: t("pricing.features.basicTemplate"), included: true },
        { name: t("pricing.features.exportPdf"), included: true },
        { name: t("pricing.features.companyData"), included: true },
        { name: t("pricing.features.watermark"), included: true, note: t("pricing.watermarkNote", "mic, în footer") },
        { name: t("pricing.features.premiumTemplates"), included: false },
        { name: t("pricing.features.saveClients"), included: false },
        { name: t("pricing.features.customColors"), included: false },
        { name: t("pricing.features.duplicateOffers"), included: false },
      ],
    },
    {
      key: "pro",
      name: t("pricing.plans.pro.name"),
      price: t("pricing.plans.pro.price"),
      description: t("pricing.plans.pro.description"),
      cta: t("pricing.plans.pro.cta"),
      popular: true,
      planType: "pro",
      features: [
        { name: t("pricing.features.unlimitedOffers"), included: true },
        { name: t("pricing.features.premiumTemplates"), included: true },
        { name: t("pricing.features.exportPdf"), included: true },
        { name: t("pricing.features.companyData"), included: true },
        { name: t("pricing.features.noWatermark"), included: true },
        { name: t("pricing.features.saveClients"), included: true },
        { name: t("pricing.features.customColors"), included: true },
        { name: t("pricing.features.duplicateOffers"), included: true },
        { name: t("pricing.features.prioritySupport"), included: false },
      ],
    },
    {
      key: "business",
      name: t("pricing.plans.business.name"),
      price: t("pricing.plans.business.price"),
      description: t("pricing.plans.business.description"),
      cta: t("pricing.plans.business.cta"),
      popular: false,
      planType: "business",
      features: [
        { name: t("pricing.features.allPro"), included: true },
        { name: t("pricing.features.multipleUsers"), included: true },
        { name: t("pricing.features.advancedStatus"), included: true },
        { name: t("pricing.features.reports"), included: true },
        { name: t("pricing.features.prioritySupport"), included: true },
        { name: t("pricing.features.apiAccess"), included: true },
        { name: t("pricing.features.customIntegrations"), included: true },
        { name: t("pricing.features.dedicatedOnboarding"), included: true },
        { name: t("pricing.features.sla"), included: true },
      ],
    },
  ];

  const getButtonLink = (plan: typeof plans[0]) => {
    return plan.planType === "free" ? "/signup" : "/checkout";
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <main className="pt-32 pb-20">
        <div className="section-container">
          {/* Back link */}
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors mb-8"
          >
            <ArrowLeft className="w-4 h-4" />
            {t("common.backToHome")}
          </Link>

          {/* Header */}
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h1 className="text-4xl sm:text-5xl font-bold text-foreground mb-4">
              {t("pricing.title")}
            </h1>
            <p className="text-lg text-muted-foreground">{t("pricing.subtitle")}</p>
          </div>

          {/* Pricing Cards */}
          <div className="grid lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {plans.map((plan) => (
              <div
                key={plan.key}
                className={`relative rounded-2xl p-8 ${
                  plan.popular
                    ? "bg-primary text-primary-foreground ring-2 ring-primary shadow-2xl lg:scale-105"
                    : "bg-card border border-border shadow-lg"
                }`}
              >
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-6 py-2 bg-accent text-accent-foreground text-sm font-semibold rounded-full shadow-lg">
                    {t("pricing.mostPopular")}
                  </div>
                )}

                <div className="mb-8">
                  <h3 className={`text-xl font-bold mb-2 ${plan.popular ? "text-primary-foreground" : "text-foreground"}`}>
                    {plan.name}
                  </h3>
                  <div className="flex items-baseline gap-1 mb-3">
                    <span className="text-lg">€</span>
                    <span className={`text-5xl font-bold ${plan.popular ? "text-primary-foreground" : "text-foreground"}`}>
                      {plan.price}
                    </span>
                    {plan.planType !== "free" && (
                      <span className={plan.popular ? "text-primary-foreground/70" : "text-muted-foreground"}>
                        {t("pricing.monthly")}
                      </span>
                    )}
                  </div>
                  <p className={`text-sm ${plan.popular ? "text-primary-foreground/80" : "text-muted-foreground"}`}>
                    {plan.description}
                  </p>
                </div>

                <ul className="space-y-4 mb-8">
                  {plan.features.map((feature) => (
                    <li key={feature.name} className="flex items-start gap-3">
                      {feature.included ? (
                        <Check className={`w-5 h-5 flex-shrink-0 mt-0.5 ${plan.popular ? "text-accent" : "text-success"}`} />
                      ) : (
                        <X className={`w-5 h-5 flex-shrink-0 mt-0.5 ${plan.popular ? "text-primary-foreground/40" : "text-muted-foreground/50"}`} />
                      )}
                      <span className={`text-sm ${feature.included ? (plan.popular ? "text-primary-foreground" : "text-foreground") : (plan.popular ? "text-primary-foreground/50" : "text-muted-foreground")}`}>
                        {feature.name}
                        {"note" in feature && feature.note && (
                          <span className={`ml-1 ${plan.popular ? "text-primary-foreground/60" : "text-muted-foreground"}`}>
                            ({feature.note})
                          </span>
                        )}
                      </span>
                    </li>
                  ))}
                </ul>

                <Link to={getButtonLink(plan)} state={{ plan: plan.planType, price: plan.price }}>
                  <Button
                    variant={plan.popular ? "accent" : "outline"}
                    size="lg"
                    className={`w-full ${plan.popular ? "" : "border-border hover:bg-secondary"}`}
                  >
                    {plan.cta}
                  </Button>
                </Link>
              </div>
            ))}
          </div>

          {/* FAQ link */}
          <div className="text-center mt-16">
            <p className="text-muted-foreground mb-4">{t("pricing.faqQuestion")}</p>
            <Link to="/#faq" className="text-primary hover:text-primary/80 font-medium">
              {t("pricing.faqLink")}
            </Link>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Pricing;