// src/pages/auth/ForgotPassword.tsx
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { sendPasswordResetEmail } from 'firebase/auth';
import { auth } from '@/lib/firebase';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { FileText, Mail, ArrowLeft, CheckCircle2 } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import LanguageSelector from '@/components/LanguageSelector';

const ForgotPassword = () => {
  const { t } = useTranslation();
  const { toast } = useToast();
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setLoading(true);
    try {
      await sendPasswordResetEmail(auth, email.trim());
      setSent(true);
      toast({
        title: t('auth.forgot.successTitle'),
        description: t('auth.forgot.successDesc'),
      });
    } catch {
      setSent(true);
      toast({
        title: t('auth.forgot.successTitle'),
        description: t('auth.forgot.successDesc'),
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-background flex">
      {/* Language selector */}
      <div className="fixed top-4 right-4 z-50">
        <LanguageSelector variant="outline" />
      </div>

      {/* Left — Form */}
      <div className="flex-1 flex items-center justify-center p-8">
        <div className="w-full max-w-md">
          {/* Logo */}
          <Link to="/" className="inline-flex items-center gap-2 mb-8">
            <div className="w-10 h-10 rounded-xl bg-primary flex items-center justify-center">
              <FileText className="w-5 h-5 text-primary-foreground" />
            </div>
            <span className="text-2xl font-bold text-foreground">OfferCraft</span>
          </Link>

          {!sent ? (
            <>
              <h1 className="text-3xl font-bold text-foreground mb-2">
                {t('auth.forgot.title')}
              </h1>
              <p className="text-muted-foreground mb-8">
                {t('auth.forgot.subtitle')}
              </p>

              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <Label htmlFor="email">{t('auth.forgot.email')}</Label>
                  <div className="relative mt-1.5">
                    <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                    <Input
                      id="email"
                      type="email"
                      placeholder={t('auth.forgot.emailPlaceholder')}
                      value={email}
                      onChange={e => setEmail(e.target.value)}
                      className="pl-11 h-12"
                      required
                    />
                  </div>
                </div>

                <Button type="submit" variant="accent" size="lg" className="w-full" disabled={loading}>
                  <Mail className="w-5 h-5" />
                  {loading
                    ? t('auth.forgot.submitting')
                    : t('auth.forgot.submit')}
                </Button>
              </form>
            </>
          ) : (
            <div className="text-center">
              <div className="w-20 h-20 rounded-full bg-success/10 flex items-center justify-center mx-auto mb-6">
                <CheckCircle2 className="w-10 h-10 text-success" />
              </div>
              <h1 className="text-2xl font-bold text-foreground mb-3">
                {t('auth.forgot.successTitle')}
              </h1>
              <p className="text-muted-foreground mb-8">
                {t('auth.forgot.successDesc')}
              </p>
              <p className="text-xs text-muted-foreground">
                {t('auth.forgot.spamNote')}
              </p>
            </div>
          )}

          <div className="mt-8">
            <Link to="/login" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors">
              <ArrowLeft className="w-4 h-4" />
              {t('auth.forgot.backToLogin')}
            </Link>
          </div>
        </div>
      </div>

      {/* Right — decorative */}
      <div className="hidden lg:flex flex-1 bg-gradient-to-br from-primary to-primary/80 items-center justify-center p-12">
        <div className="max-w-md text-center">
          <div className="w-20 h-20 rounded-2xl bg-white/20 flex items-center justify-center mx-auto mb-8">
            <Mail className="w-10 h-10 text-white" />
          </div>
          <h2 className="text-3xl font-bold text-white mb-4">
            {t('auth.forgot.decorativeTitle')}
          </h2>
          <p className="text-white/80 text-lg">
            {t('auth.forgot.decorativeSubtitle')}
          </p>
        </div>
      </div>
    </div>
  );
};

export default ForgotPassword;