// src/pages/Blog.tsx
import { useTranslation } from "react-i18next";
import PublicLayout from "@/components/layout/Publiclayout";
import { Calendar, Clock, ArrowRight, BookOpen } from "lucide-react";

const Blog = () => {
  const { t } = useTranslation();

  // Articles use translation keys for dynamic content
  // In a real app these would come from a CMS; hardcoded here per language via i18n
  const articles = [
    { tag: "Tips & Tricks", tagColor: "bg-primary/10 text-primary",         date: "15 Ian 2026", readTime: "5", title: "5 elemente esențiale ale unei oferte profesionale câștigătoare", excerpt: "Descoperă ce separă o ofertă pe care clientul o acceptă imediat de una pe care o ignoră." },
    { tag: "Business",      tagColor: "bg-emerald-500/10 text-emerald-600", date: "28 Dec 2025", readTime: "7", title: "Cum să stabilești prețuri corecte ca freelancer în 2026",         excerpt: "Cel mai greu lucru pentru un freelancer nou: să pui prețul potrivit. Iată formula corectă." },
    { tag: "Productivitate", tagColor: "bg-orange-500/10 text-orange-600",  date: "10 Dec 2025", readTime: "4", title: "De ce clienții nu răspund la oferte — și cum să schimbi asta",     excerpt: "Există motive clare pentru care ofertele sunt ignorate — și soluții simple pentru fiecare." },
    { tag: "Tutorial",      tagColor: "bg-violet-500/10 text-violet-600",   date: "2 Dec 2025",  readTime: "10", title: "Ghid complet: De la prima întâlnire cu clientul la ofertă semnată", excerpt: "Un proces pas cu pas — de la prima discuție până la follow-up eficient." },
    { tag: "Legal",         tagColor: "bg-slate-500/10 text-slate-600",     date: "18 Nov 2025", readTime: "6", title: "Ce clauze obligatorii trebuie să apară în orice ofertă comercială",   excerpt: "O ofertă nu este doar un document de prețuri — are implicații legale. Iată ce nu poți omite." },
    { tag: "Design",        tagColor: "bg-rose-500/10 text-rose-600",       date: "5 Nov 2025",  readTime: "5", title: "Psihologia culorii în oferte: cum influențează designul decizia clientului", excerpt: "Culoarea, fontul și layout-ul comunică profesionalism, încredere și valoare." },
  ];

  return (
    <PublicLayout>
      <section className="section-container py-24">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 bg-primary/10 text-primary rounded-full px-4 py-1.5 text-sm font-medium mb-6">
            <BookOpen className="w-4 h-4" />
            {t('blog.badge')}
          </div>
          <h1 className="text-4xl lg:text-5xl font-bold text-foreground mb-4">{t('blog.title')}</h1>
          <p className="text-xl text-muted-foreground max-w-xl mx-auto">{t('blog.desc')}</p>
        </div>

        {/* Featured */}
        <div className="bg-gradient-to-br from-primary/5 to-primary/10 border border-primary/20 rounded-3xl p-8 lg:p-12 mb-12">
          <span className="inline-block bg-primary text-primary-foreground text-xs font-bold px-3 py-1 rounded-full mb-4">{t('blog.featured')}</span>
          <h2 className="text-3xl font-bold text-foreground mb-3 max-w-2xl">{articles[0].title}</h2>
          <p className="text-muted-foreground mb-6 max-w-2xl">{articles[0].excerpt}</p>
          <div className="flex items-center gap-6 text-sm text-muted-foreground flex-wrap">
            <span className="flex items-center gap-1.5"><Calendar className="w-4 h-4" />{articles[0].date}</span>
            <span className="flex items-center gap-1.5"><Clock className="w-4 h-4" />{articles[0].readTime} {t('blog.readTime')}</span>
            <a href="#" className="flex items-center gap-1.5 text-primary font-medium hover:underline">{t('blog.readMore')} <ArrowRight className="w-4 h-4" /></a>
          </div>
        </div>

        {/* Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {articles.slice(1).map((a, i) => (
            <article key={i} className="bg-card border border-border rounded-2xl p-6 hover:shadow-lg transition-shadow group cursor-pointer">
              <span className={`inline-block text-xs font-semibold px-2.5 py-1 rounded-full mb-4 ${a.tagColor}`}>{a.tag}</span>
              <h3 className="font-semibold text-foreground mb-2 group-hover:text-primary transition-colors leading-snug">{a.title}</h3>
              <p className="text-sm text-muted-foreground mb-4 line-clamp-3">{a.excerpt}</p>
              <div className="flex items-center justify-between text-xs text-muted-foreground">
                <span className="flex items-center gap-1"><Calendar className="w-3 h-3" />{a.date}</span>
                <span className="flex items-center gap-1"><Clock className="w-3 h-3" />{a.readTime} {t('blog.readTime')}</span>
              </div>
            </article>
          ))}
        </div>

        <div className="text-center mt-12 text-muted-foreground">
          <p>{t('blog.soon')}{" "}<a href="/signup" className="text-primary font-medium hover:underline">{t('blog.subscribe')}</a></p>
        </div>
      </section>
    </PublicLayout>
  );
};

export default Blog;