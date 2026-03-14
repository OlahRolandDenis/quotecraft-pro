import { useTranslation } from "react-i18next";
import { Building2, TableProperties, Download } from "lucide-react";

const icons = [Building2, TableProperties, Download];
const colors = [
  "from-primary/20 to-primary/5",
  "from-accent/20 to-accent/5",
  "from-success/20 to-success/5",
];
const numbers = ["01", "02", "03"];
const stepKeys = ["step1", "step2", "step3"];

const HowItWorks = () => {
  const { t } = useTranslation();

  return (
    <section id="how-it-works" className="py-20 lg:py-32">
      <div className="section-container">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">
            {t("landing.howItWorks.title")}
          </h2>
          <p className="text-lg text-muted-foreground">
            {t("landing.howItWorks.subtitle")}
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8 lg:gap-12">
          {stepKeys.map((key, index) => {
            const Icon = icons[index];
            return (
              <div key={key} className="relative">
                {index < stepKeys.length - 1 && (
                  <div className="hidden lg:block absolute top-16 left-full w-full h-0.5 bg-gradient-to-r from-border via-border to-transparent -translate-x-1/2 z-0" />
                )}

                <div className="relative z-10 text-center lg:text-left">
                  <div className="inline-flex items-center justify-center mb-6">
                    <div className={`w-20 h-20 rounded-2xl bg-gradient-to-br ${colors[index]} flex items-center justify-center relative`}>
                      <Icon className="w-8 h-8 text-foreground" />
                      <div className="absolute -top-2 -right-2 w-8 h-8 rounded-full bg-primary flex items-center justify-center text-primary-foreground text-sm font-bold">
                        {numbers[index]}
                      </div>
                    </div>
                  </div>

                  <h3 className="text-xl font-semibold text-foreground mb-3">
                    {t(`landing.howItWorks.${key}Title`)}
                  </h3>
                  <p className="text-muted-foreground">
                    {t(`landing.howItWorks.${key}Desc`)}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;