// src/components/layout/LegalLayout.tsx
import { useTranslation } from "react-i18next";
import PublicLayout from "@/components/layout/Publiclayout";

interface Section {
  title: string;
  content: string | string[];
}

interface LegalLayoutProps {
  titleKey: string;
  subtitleKey: string;
  lastUpdated: string;
  sections: Section[];
}

const LegalLayout = ({ titleKey, subtitleKey, lastUpdated, sections }: LegalLayoutProps) => {
  const { t } = useTranslation();

  return (
    <PublicLayout>
      {/* Header */}
      <div className="bg-muted/30 border-b border-border">
        <div className="section-container py-16">
          <p className="text-sm text-muted-foreground mb-2">{t('legal.lastUpdated')}: {lastUpdated}</p>
          <h1 className="text-3xl lg:text-4xl font-bold text-foreground mb-3">{t(titleKey)}</h1>
          <p className="text-muted-foreground max-w-2xl">{t(subtitleKey)}</p>
        </div>
      </div>

      {/* Content */}
      <div className="section-container py-16">
        <div className="max-w-3xl space-y-10">
          {sections.map((section, i) => (
            <section key={i}>
              <h2 className="text-xl font-semibold text-foreground mb-4 pb-2 border-b border-border">
                {i + 1}. {section.title}
              </h2>
              {Array.isArray(section.content) ? (
                <ul className="space-y-2 text-muted-foreground leading-relaxed list-none">
                  {section.content.map((item, j) => (
                    <li key={j} className="flex gap-2">
                      <span className="text-primary mt-1.5 flex-shrink-0">•</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="text-muted-foreground leading-relaxed">{section.content}</p>
              )}
            </section>
          ))}
        </div>

        <div className="max-w-3xl mt-16 pt-8 border-t border-border">
          <p className="text-sm text-muted-foreground">
            {t('legal.contactNote')}{" "}
            <a href="mailto:legal@offercraft.io" className="text-primary hover:underline">legal@offercraft.io</a>
          </p>
        </div>
      </div>
    </PublicLayout>
  );
};

export default LegalLayout;