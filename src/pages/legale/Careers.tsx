// src/pages/Careers.tsx
import { useTranslation } from "react-i18next";
import PublicLayout from "@/components/layout/Publiclayout";
import { Briefcase, Heart, Coffee, Zap, Globe, Home } from "lucide-react";

const Careers = () => {
  const { t } = useTranslation();

  const perks = [
    { icon: Home,     title: t('careers.p1title'), desc: t('careers.p1desc') },
    { icon: Globe,    title: t('careers.p2title'), desc: t('careers.p2desc') },
    { icon: Coffee,   title: t('careers.p3title'), desc: t('careers.p3desc') },
    { icon: Zap,      title: t('careers.p4title'), desc: t('careers.p4desc') },
    { icon: Heart,    title: t('careers.p5title'), desc: t('careers.p5desc') },
    { icon: Briefcase,title: t('careers.p6title'), desc: t('careers.p6desc') },
  ];

  return (
    <PublicLayout>
      {/* Hero */}
      <section className="section-container py-24 text-center">
        <div className="inline-flex items-center gap-2 bg-primary/10 text-primary rounded-full px-4 py-1.5 text-sm font-medium mb-6">
          <Briefcase className="w-4 h-4" />
          {t('careers.badge')}
        </div>
        <h1 className="text-4xl lg:text-6xl font-bold text-foreground mb-6">
          {t('careers.heroTitle1')}<br />
          <span className="text-primary">{t('careers.heroTitle2')}</span>
        </h1>
        <p className="text-xl text-muted-foreground max-w-2xl mx-auto">{t('careers.heroDesc')}</p>
      </section>

      {/* Perks */}
      <section className="bg-muted/30 py-20">
        <div className="section-container">
          <h2 className="text-2xl font-bold text-foreground text-center mb-12">{t('careers.whyTitle')}</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {perks.map((p, i) => (
              <div key={i} className="bg-background rounded-2xl p-6 border border-border">
                <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center mb-4">
                  <p.icon className="w-5 h-5 text-primary" />
                </div>
                <h3 className="font-semibold text-foreground mb-1">{p.title}</h3>
                <p className="text-sm text-muted-foreground">{p.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Open positions */}
      <section className="section-container py-24">
        <h2 className="text-3xl font-bold text-foreground mb-4 text-center">{t('careers.positionsTitle')}</h2>
        <p className="text-center text-muted-foreground mb-12 max-w-xl mx-auto">{t('careers.positionsDesc')}</p>
        <div className="max-w-lg mx-auto bg-muted/30 rounded-2xl border border-border p-10 text-center">
          <Briefcase className="w-14 h-14 text-muted-foreground/40 mx-auto mb-4" />
          <h3 className="font-semibold text-foreground mb-2">{t('careers.noPositions')}</h3>
          <p className="text-muted-foreground text-sm mb-6">{t('careers.noPositionsDesc')}</p>
          <a
            href="mailto:careers@offercraft.io"
            className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-6 py-3 rounded-xl font-medium hover:bg-primary/90 transition-colors"
          >
            {t('careers.sendCV')}
          </a>
        </div>
      </section>
    </PublicLayout>
  );
};

export default Careers;