// src/pages/Contact.tsx
import { useState } from "react";
import { useTranslation } from "react-i18next";
import PublicLayout from "@/components/layout/Publiclayout";
import { Mail, MessageSquare, Clock, CheckCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

const Contact = () => {
  const { t } = useTranslation();
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
  };

  return (
    <PublicLayout>
      <section className="section-container py-24">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 bg-primary/10 text-primary rounded-full px-4 py-1.5 text-sm font-medium mb-6">
            <MessageSquare className="w-4 h-4" />
            {t('contact.badge')}
          </div>
          <h1 className="text-4xl lg:text-5xl font-bold text-foreground mb-4">{t('contact.title')}</h1>
          <p className="text-xl text-muted-foreground max-w-xl mx-auto">{t('contact.desc')}</p>
        </div>

        <div className="grid lg:grid-cols-2 gap-16 max-w-5xl mx-auto">
          {/* Info */}
          <div className="space-y-8">
            <div className="flex gap-4">
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0">
                <Mail className="w-5 h-5 text-primary" />
              </div>
              <div>
                <h3 className="font-semibold text-foreground mb-1">{t('contact.emailTitle')}</h3>
                <p className="text-muted-foreground text-sm">{t('contact.emailDesc')}</p>
                <a href="mailto:hello@offercraft.io" className="text-primary font-medium hover:underline">hello@offercraft.io</a>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0">
                <MessageSquare className="w-5 h-5 text-primary" />
              </div>
              <div>
                <h3 className="font-semibold text-foreground mb-1">{t('contact.partnersTitle')}</h3>
                <p className="text-muted-foreground text-sm">{t('contact.partnersDesc')}</p>
                <a href="mailto:partners@offercraft.io" className="text-primary font-medium hover:underline">partners@offercraft.io</a>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0">
                <Clock className="w-5 h-5 text-primary" />
              </div>
              <div>
                <h3 className="font-semibold text-foreground mb-1">{t('contact.scheduleTitle')}</h3>
                <p className="text-muted-foreground text-sm">{t('contact.scheduleHours')}</p>
                <p className="text-muted-foreground text-sm">{t('contact.scheduleResponse')}</p>
              </div>
            </div>

            <div className="bg-muted/40 rounded-2xl p-6 border border-border">
              <h4 className="font-semibold text-foreground mb-2">{t('contact.faqTitle')}</h4>
              <p className="text-sm text-muted-foreground mb-3">{t('contact.faqDesc')}</p>
              <a href="/#faq" className="text-primary font-medium text-sm hover:underline">{t('contact.faqLink')}</a>
            </div>
          </div>

          {/* Form */}
          {sent ? (
            <div className="flex flex-col items-center justify-center text-center py-16 bg-muted/20 rounded-2xl border border-border">
              <CheckCircle className="w-16 h-16 text-emerald-500 mb-4" />
              <h3 className="text-xl font-semibold text-foreground mb-2">{t('contact.sentTitle')}</h3>
              <p className="text-muted-foreground max-w-xs">{t('contact.sentDesc')} {form.email}.</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="name">{t('contact.nameLabel')}</Label>
                  <Input id="name" placeholder={t('contact.namePlaceholder')} className="mt-1.5" required value={form.name} onChange={e => setForm(f => ({ ...f, name: e.target.value }))} />
                </div>
                <div>
                  <Label htmlFor="email">Email</Label>
                  <Input id="email" type="email" placeholder="ion@compania.ro" className="mt-1.5" required value={form.email} onChange={e => setForm(f => ({ ...f, email: e.target.value }))} />
                </div>
              </div>
              <div>
                <Label htmlFor="subject">{t('contact.subjectLabel')}</Label>
                <Input id="subject" placeholder={t('contact.subjectPlaceholder')} className="mt-1.5" required value={form.subject} onChange={e => setForm(f => ({ ...f, subject: e.target.value }))} />
              </div>
              <div>
                <Label htmlFor="message">{t('contact.messageLabel')}</Label>
                <Textarea id="message" placeholder={t('contact.messagePlaceholder')} className="mt-1.5 min-h-[160px]" required value={form.message} onChange={e => setForm(f => ({ ...f, message: e.target.value }))} />
              </div>
              <Button type="submit" variant="accent" size="lg" className="w-full">
                {t('contact.submit')}
              </Button>
              <p className="text-xs text-center text-muted-foreground">
                {t('contact.privacyNote')}{" "}
                <a href="/privacy" className="underline">{t('contact.privacyLink')}</a>.
              </p>
            </form>
          )}
        </div>
      </section>
    </PublicLayout>
  );
};

export default Contact;