// src/pages/About.tsx
import { useTranslation } from "react-i18next";
import PublicLayout from "@/components/layout/Publiclayout";
import { FileText, Target, Heart, Zap, Users, Globe } from "lucide-react";
import { Link } from "react-router-dom";

const About = () => {
  const { t } = useTranslation();

  const values = [
    { icon: Target, title: t('about.v1title'), desc: t('about.v1desc') },
    { icon: Heart,  title: t('about.v2title'), desc: t('about.v2desc') },
    { icon: Zap,    title: t('about.v3title'), desc: t('about.v3desc') },
    { icon: Globe,  title: t('about.v4title'), desc: t('about.v4desc') },
  ];

  const stats = [
    { value: "5,000+", label: t('about.statsOffers') },
    { value: "1,200+", label: t('about.statsUsers') },
    { value: "50+",    label: t('about.statsCurrencies') },
    { value: "3",      label: t('about.statsLanguages') },
  ];

  return (
    <PublicLayout>
      {/* Hero */}
      <section className="section-container py-24 text-center">
        <div className="inline-flex items-center gap-2 bg-primary/10 text-primary rounded-full px-4 py-1.5 text-sm font-medium mb-6">
          <FileText className="w-4 h-4" />
          {t('about.badge')}
        </div>
        <h1 className="text-4xl lg:text-6xl font-bold text-foreground mb-6 leading-tight">
          {t('about.heroTitle1')}<br />
          <span className="text-primary">{t('about.heroTitle2')}</span>
        </h1>
        <p className="text-xl text-muted-foreground max-w-2xl mx-auto">{t('about.heroDesc')}</p>
      </section>

      {/* Stats */}
      <section className="bg-foreground text-background py-16">
        <div className="section-container">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {stats.map((s, i) => (
              <div key={i}>
                <div className="text-4xl font-bold text-primary mb-2">{s.value}</div>
                <div className="text-background/70 text-sm">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Story */}
      <section className="section-container py-24">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-3xl font-bold text-foreground mb-6">{t('about.storyTitle')}</h2>
          <div className="space-y-4 text-muted-foreground leading-relaxed">
            <p>{t('about.story1')}</p>
            <p>{t('about.story2')}</p>
            <p>{t('about.story3')}</p>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="bg-muted/30 py-24">
        <div className="section-container">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-foreground mb-4">{t('about.valuesTitle')}</h2>
            <p className="text-muted-foreground max-w-xl mx-auto">{t('about.valuesDesc')}</p>
          </div>
          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {values.map((v, i) => (
              <div key={i} className="bg-background rounded-2xl p-8 border border-border">
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4">
                  <v.icon className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-lg font-semibold text-foreground mb-2">{v.title}</h3>
                <p className="text-muted-foreground">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="section-container py-24 text-center">
        <Users className="w-12 h-12 text-primary mx-auto mb-4" />
        <h2 className="text-3xl font-bold text-foreground mb-4">{t('about.teamTitle')}</h2>
        <p className="text-muted-foreground max-w-xl mx-auto mb-8">{t('about.teamDesc')}</p>
        <p className="text-muted-foreground">
          {t('about.teamCTA')}{" "}
          <Link to="/contact" className="text-primary font-medium hover:underline">{t('contact.badge')}</Link>
        </p>
      </section>
    </PublicLayout>
  );
};

export default About;