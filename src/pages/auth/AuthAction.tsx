// src/pages/auth/AuthAction.tsx
//
// Firebase trimite userul la: /auth/action?mode=verifyEmail&oobCode=XXX
// Această pagină aplică codul automat → userul nu trebuie să facă nimic manual.
// Dacă e succes: redirect automat la /onboarding după 2s.
// Dacă e eroare: arată mesaj + buton să solicite link nou.

import { useEffect, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { applyActionCode } from 'firebase/auth';
import { useTranslation } from 'react-i18next';
import { auth } from '@/lib/firebase';
import { FileText, CheckCircle2, XCircle, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useAuth } from '@/contexts/AuthContext';

type Status = 'loading' | 'success' | 'error';

const AuthAction = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const { reloadUser } = useAuth();
  const [status, setStatus] = useState<Status>('loading');
  const [errorMsg, setErrorMsg] = useState('');

  useEffect(() => {
    const mode = searchParams.get('mode');
    const oobCode = searchParams.get('oobCode');

    if (mode === 'verifyEmail' && oobCode) {
      verifyEmail(oobCode);
    } else {
      setErrorMsg(t('auth.action.invalidLink', 'Link invalid sau expirat.'));
      setStatus('error');
    }
  }, []);

  const verifyEmail = async (code: string) => {
    try {
      await applyActionCode(auth, code);
      await reloadUser();
      setStatus('success');
      // Redirect automat la onboarding după 2 secunde
      setTimeout(() => navigate('/onboarding'), 2000);
    } catch (err: any) {
      const msg =
        err.code === 'auth/invalid-action-code'
          ? t('auth.action.expiredLink', 'Link-ul a expirat sau a fost deja folosit.')
          : t('auth.action.genericError', 'A apărut o eroare. Încearcă din nou.');
      setErrorMsg(msg);
      setStatus('error');
    }
  };

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-8">
      <div className="w-full max-w-md text-center">
        {/* Logo */}
        <div className="w-14 h-14 rounded-2xl bg-primary flex items-center justify-center mx-auto mb-10">
          <FileText className="w-7 h-7 text-primary-foreground" />
        </div>

        {status === 'loading' && (
          <>
            <div className="w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-6">
              <Loader2 className="w-10 h-10 text-primary animate-spin" />
            </div>
            <h1 className="text-2xl font-bold text-foreground mb-3">
              {t('auth.action.verifying', 'Se verifică emailul...')}
            </h1>
            <p className="text-muted-foreground">
              {t('auth.action.pleaseWait', 'Te rugăm să aștepți câteva secunde.')}
            </p>
          </>
        )}

        {status === 'success' && (
          <>
            <div className="w-20 h-20 rounded-full bg-success/10 flex items-center justify-center mx-auto mb-6">
              <CheckCircle2 className="w-10 h-10 text-success" />
            </div>
            <h1 className="text-2xl font-bold text-foreground mb-3">
              {t('auth.action.successTitle', 'Email confirmat!')}
            </h1>
            <p className="text-muted-foreground mb-2">
              {t('auth.action.successDesc', 'Contul tău a fost verificat cu succes.')}
            </p>
            <p className="text-sm text-muted-foreground">
              {t('auth.action.redirecting', 'Ești redirecționat automat...')}
            </p>
            {/* Bară de progres animată 2s */}
            <div className="mt-6 h-1.5 bg-muted rounded-full overflow-hidden">
              <div
                className="h-full bg-success rounded-full"
                style={{ animation: 'grow-width 2s linear forwards' }}
              />
            </div>
            <style>{`
              @keyframes grow-width {
                from { width: 0% }
                to   { width: 100% }
              }
            `}</style>
          </>
        )}

        {status === 'error' && (
          <>
            <div className="w-20 h-20 rounded-full bg-destructive/10 flex items-center justify-center mx-auto mb-6">
              <XCircle className="w-10 h-10 text-destructive" />
            </div>
            <h1 className="text-2xl font-bold text-foreground mb-3">
              {t('auth.action.errorTitle', 'Verificare eșuată')}
            </h1>
            <p className="text-muted-foreground mb-8">{errorMsg}</p>
            <div className="flex flex-col gap-3">
              <Button variant="accent" onClick={() => navigate('/verify-email')}>
                {t('auth.action.requestNewLink', 'Solicită un link nou')}
              </Button>
              <Button variant="outline" onClick={() => navigate('/login')}>
                {t('auth.action.backToLogin', 'Înapoi la autentificare')}
              </Button>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default AuthAction;