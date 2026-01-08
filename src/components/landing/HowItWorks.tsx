import { Building2, TableProperties, Download } from "lucide-react";

const steps = [
  {
    number: "01",
    icon: Building2,
    title: "Adaugă datele firmei",
    description: "Introdu numele firmei, CUI, adresa și încarcă logo-ul. Faci asta o singură dată.",
    color: "from-primary/20 to-primary/5",
  },
  {
    number: "02",
    icon: TableProperties,
    title: "Creează oferta",
    description: "Completează un tabel simplu cu serviciile sau produsele tale: descriere, cantitate, preț. Calculele se fac automat.",
    color: "from-accent/20 to-accent/5",
  },
  {
    number: "03",
    icon: Download,
    title: "Generează PDF",
    description: "Apasă butonul și primești un PDF profesionist, branduit, gata de trimis clientului.",
    color: "from-success/20 to-success/5",
  },
];

const HowItWorks = () => {
  return (
    <section id="how-it-works" className="py-20 lg:py-32">
      <div className="section-container">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">
            Cum funcționează?
          </h2>
          <p className="text-lg text-muted-foreground">
            Trei pași simpli și ai o ofertă profesională gata de trimis.
          </p>
        </div>

        {/* Steps */}
        <div className="grid lg:grid-cols-3 gap-8 lg:gap-12">
          {steps.map((step, index) => (
            <div key={step.number} className="relative">
              {/* Connector line for desktop */}
              {index < steps.length - 1 && (
                <div className="hidden lg:block absolute top-16 left-full w-full h-0.5 bg-gradient-to-r from-border via-border to-transparent -translate-x-1/2 z-0" />
              )}
              
              <div className="relative z-10 text-center lg:text-left">
                {/* Step number */}
                <div className="inline-flex items-center justify-center mb-6">
                  <div className={`w-20 h-20 rounded-2xl bg-gradient-to-br ${step.color} flex items-center justify-center relative`}>
                    <step.icon className="w-8 h-8 text-foreground" />
                    <div className="absolute -top-2 -right-2 w-8 h-8 rounded-full bg-primary flex items-center justify-center text-primary-foreground text-sm font-bold">
                      {step.number}
                    </div>
                  </div>
                </div>

                <h3 className="text-xl font-semibold text-foreground mb-3">
                  {step.title}
                </h3>
                <p className="text-muted-foreground">
                  {step.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
