import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Check, X, ArrowLeft } from "lucide-react";
import Navbar from "@/components/landing/Navbar";
import Footer from "@/components/landing/Footer";

const plans = [
  {
    name: "Free",
    price: "0",
    period: "",
    description: "Perfect pentru a testa aplicația și a vedea cum funcționează.",
    features: [
      { name: "3 oferte pe lună", included: true },
      { name: "1 template PDF basic", included: true },
      { name: "Export PDF", included: true },
      { name: "Date firmă & logo", included: true },
      { name: "Watermark pe PDF", included: true, note: "mic, în footer" },
      { name: "Template-uri premium", included: false },
      { name: "Salvare clienți", included: false },
      { name: "Culori personalizate", included: false },
      { name: "Duplicare oferte", included: false },
    ],
    cta: "Începe gratuit",
    popular: false,
  },
  {
    name: "Pro",
    price: "9",
    period: "/lună",
    description: "Pentru freelanceri și consultanți activi care trimit oferte regulat.",
    features: [
      { name: "Oferte nelimitate", included: true },
      { name: "Template-uri premium", included: true },
      { name: "Export PDF", included: true },
      { name: "Date firmă & logo", included: true },
      { name: "Fără watermark", included: true },
      { name: "Salvare clienți", included: true },
      { name: "Culori personalizate", included: true },
      { name: "Duplicare oferte", included: true },
      { name: "Suport prioritar", included: false },
    ],
    cta: "Alege Pro",
    popular: true,
  },
  {
    name: "Business",
    price: "29",
    period: "/lună",
    description: "Pentru agenții și echipe care au nevoie de funcții avansate.",
    features: [
      { name: "Toate din Pro", included: true },
      { name: "Utilizatori multipli", included: true },
      { name: "Status avansat oferte", included: true },
      { name: "Rapoarte & statistici", included: true },
      { name: "Suport prioritar", included: true },
      { name: "API access", included: true },
      { name: "Integrări custom", included: true },
      { name: "Onboarding dedicat", included: true },
      { name: "SLA garantat", included: true },
    ],
    cta: "Contactează-ne",
    popular: false,
  },
];

const Pricing = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <main className="pt-32 pb-20">
        <div className="section-container">
          {/* Back link */}
          <Link to="/" className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors mb-8">
            <ArrowLeft className="w-4 h-4" />
            Înapoi la pagina principală
          </Link>

          {/* Header */}
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h1 className="text-4xl sm:text-5xl font-bold text-foreground mb-4">
              Alege planul potrivit pentru tine
            </h1>
            <p className="text-lg text-muted-foreground">
              Începe gratuit și fă upgrade când afacerea ta crește. Fără contracte pe termen lung.
            </p>
          </div>

          {/* Pricing Cards */}
          <div className="grid lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {plans.map((plan) => (
              <div
                key={plan.name}
                className={`relative rounded-2xl p-8 ${
                  plan.popular
                    ? "bg-primary text-primary-foreground ring-2 ring-primary shadow-2xl lg:scale-105"
                    : "bg-card border border-border shadow-lg"
                }`}
              >
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-6 py-2 bg-accent text-accent-foreground text-sm font-semibold rounded-full shadow-lg">
                    Cel mai popular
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
                    {plan.period && (
                      <span className={plan.popular ? "text-primary-foreground/70" : "text-muted-foreground"}>
                        {plan.period}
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
                      <span className={`text-sm ${
                        feature.included
                          ? plan.popular ? "text-primary-foreground" : "text-foreground"
                          : plan.popular ? "text-primary-foreground/50" : "text-muted-foreground"
                      }`}>
                        {feature.name}
                        {feature.note && (
                          <span className={`ml-1 ${plan.popular ? "text-primary-foreground/60" : "text-muted-foreground"}`}>
                            ({feature.note})
                          </span>
                        )}
                      </span>
                    </li>
                  ))}
                </ul>

                <Link to="/signup">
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
            <p className="text-muted-foreground mb-4">
              Ai întrebări despre prețuri sau funcționalități?
            </p>
            <Link to="/#faq" className="text-primary hover:text-primary/80 font-medium">
              Vezi secțiunea de întrebări frecvente →
            </Link>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Pricing;
