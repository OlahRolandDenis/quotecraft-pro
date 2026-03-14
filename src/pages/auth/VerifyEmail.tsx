// src/pages/auth/VerifyEmail.tsx
import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { FileText, Mail, RefreshCw, CheckCircle2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useAuth } from '@/contexts/AuthContext';
import { useToast } from '@/hooks/use-toast';
import LanguageSelector from '@/components/LanguageSelector';

const VerifyEmail = () => {
  const { t } = useTranslation();
  const { user, resendVerification, reloadUser, logout } = useAuth();
  const { toast } = useToast();
  const navigate = useNavigate();

  const [resendLoading, setResendLoading] = useState(false);
  const [checkLoading, setCheckLoading] = useState(false);
  const [cooldown, setCooldown] = useState(0);

  useEffect(() => {
    if (cooldown <= 0) return;
    const t = setTimeout(() => setCooldown(c => c - 1), 1000);
    return () => clearTimeout(t);
  }, [cooldown]);

  useEffect(() => {
    if (user?.emailVerified) navigate('/onboarding');
  }, [user]);

  const handleResend = async () => {
    if (cooldown > 0) return;
    setResendLoading(true);
    try {
      await resendVerification();
      toast({
        title: t('auth.verify.resendSuccess'),
        description: t('auth.verify.resendDesc'),
      });
      setCooldown(60);
    } catch {
      toast({
        title: t('common.error'),
        description: t('auth.verify.resendError'),
        variant: 'destructive',
      });
    } finally {
      setResendLoading(false);
    }
  };

  const handleCheck = async () => {
    setCheckLoading(true);
    try {
      await reloadUser();
      const { getAuth } = await import('firebase/auth');
      const verified = getAuth().currentUser?.emailVerified ?? false;
      if (verified) {
        toast({ title: t('auth.verify.confirmedTitle') });
        navigate('/onboarding');
      } else {
        toast({
          title: t('auth.verify.notYetTitle'),
          description: t('auth.verify.notYetDesc'),
          variant: 'destructive',
        });
      }
    } catch {
      toast({
        title: t('common.error'),
        description: t('auth.verify.checkError'),
        variant: 'destructive',
      });
    } finally {
      setCheckLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-8">
      <div className="fixed top-4 right-4 z-50">
        <LanguageSelector variant="outline" />
      </div>

      <div className="w-full max-w-md text-center">
        <div className="w-14 h-14 rounded-2xl bg-primary flex items-center justify-center mx-auto mb-8">
          <FileText className="w-7 h-7 text-primary-foreground" />
        </div>

        <div className="w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-6">
          <Mail className="w-10 h-10 text-primary" />
        </div>

        <h1 className="text-2xl font-bold text-foreground mb-3">
          {t('auth.verify.title')}
        </h1>
        <p className="text-muted-foreground mb-1">
          {t('auth.verify.sentTo')}
        </p>
        <p className="font-semibold text-foreground mb-6 text-lg break-all">
          {user?.email}
        </p>

        <div className="bg-secondary/50 rounded-xl p-5 mb-8 text-left space-y-3">
          {[
            t('auth.verify.step1'),
            t('auth.verify.step2'),
            t('auth.verify.step3'),
          ].map((step, i) => (
            <div key={i} className="flex items-start gap-3">
              <div className="w-6 h-6 rounded-full bg-primary flex items-center justify-center flex-shrink-0 mt-0.5">
                <span className="text-xs font-bold text-primary-foreground">{i + 1}</span>
              </div>
              <p className="text-sm text-foreground">{step}</p>
            </div>
          ))}
        </div>

        <div className="space-y-3">
          <Button variant="accent" size="lg" className="w-full" onClick={handleCheck} disabled={checkLoading}>
            {checkLoading
              ? <RefreshCw className="w-5 h-5 animate-spin" />
              : <CheckCircle2 className="w-5 h-5" />}
            {checkLoading
              ? t('auth.verify.checking')
              : t('auth.verify.iConfirmed')}
          </Button>

          <Button variant="outline" size="lg" className="w-full" onClick={handleResend}
            disabled={resendLoading || cooldown > 0}>
            <RefreshCw className={`w-4 h-4 ${resendLoading ? 'animate-spin' : ''}`} />
            {cooldown > 0
              ? `${t('auth.verify.resendIn')} ${cooldown}s`
              : t('auth.verify.resend')}
          </Button>
        </div>

        <p className="text-xs text-muted-foreground mt-6">
          {t('auth.verify.spamNote')}{' '}
          <strong>Spam</strong> / <strong>Junk</strong>.
        </p>

        <button onClick={async () => { await logout(); navigate('/login'); }}
          className="text-sm text-muted-foreground hover:text-foreground mt-5 underline underline-offset-2 block mx-auto">
          {t('auth.verify.useOtherAccount')}
        </button>
      </div>
    </div>
  );
};

export default VerifyEmail;