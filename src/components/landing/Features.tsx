import { useTranslation } from "react-i18next";
import { Clock, Palette, Archive, FileText, Mail, Copy } from "lucide-react";

const icons = [Clock, Palette, Archive, FileText, Mail, Copy];
const featureKeys = ["saveTime", "lookPro", "savedAll", "autoCalc", "sendInstant", "duplicate"];

const Features = () => {
  const { t } = useTranslation();

  return (
    <section id="features" className="py-20 lg:py-32 bg-secondary/30">
      <div className="section-container">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">
            {t("landing.features.title")}
          </h2>
          <p className="text-lg text-muted-foreground">
            {t("landing.features.subtitle")}
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {featureKeys.map((key, index) => {
            const Icon = icons[index];
            return (
              <div
                key={key}
                className="feature-card group"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                  <Icon className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-lg font-semibold text-foreground mb-2">
                  {t(`landing.features.${key}.title`)}
                </h3>
                <p className="text-muted-foreground">
                  {t(`landing.features.${key}.desc`)}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Features;