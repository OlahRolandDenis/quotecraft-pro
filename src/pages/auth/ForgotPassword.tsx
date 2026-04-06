// src/pages/auth/ForgotPassword.tsx
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { FileText, Mail, ArrowRight, ArrowLeft } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import LanguageSelector from "@/components/LanguageSelector";
import { sendPasswordResetEmail } from "firebase/auth";
import { auth } from "@/lib/firebase";

const ForgotPassword = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const { toast } = useToast();
  
  const [email, setEmail] = useState("");
  const [isSent, setIsSent] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const emailSchema = z.string().email({ message: t("auth.signup.emailInvalid") });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    const result = emailSchema.safeParse(email);
    if (!result.success) {
      setError(result.error.errors[0].message);
      return;
    }

    setIsLoading(true);
    
    try {
      await sendPasswordResetEmail(auth, email);
      setIsSent(true);
    } catch (error: any) {
      let errorMessage = t("auth.forgot.errorGeneric");
      if (error.code === "auth/user-not-found") {
        errorMessage = t("auth.forgot.errorNotFound");
      }
      toast({
        title: t("auth.forgot.errorTitle"),
        description: errorMessage,
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-background flex">
      {/* Language selector */}
      <div className="fixed top-4 right-4 z-50">
        <LanguageSelector variant="outline" />
      </div>

      {/* Left side */}
      <div className="flex-1 flex items-center justify-center p-8">
        <div className="w-full max-w-md">
          {/* Logo */}
          <Link to="/" className="inline-flex items-center gap-2 mb-8">
            <div className="w-10 h-10 rounded-xl bg-primary flex items-center justify-center">
              <FileText className="w-5 h-5 text-primary-foreground" />
            </div>
            <span className="text-2xl font-bold text-foreground">Proposo</span>
          </Link>

          {isSent ? (
            <div className="bg-card border border-border p-8 rounded-xl shadow-sm text-center">
              <Mail className="mx-auto w-12 h-12 text-success mb-4" />
              <h1 className="text-2xl font-bold text-foreground mb-2">{t("auth.forgot.sentTitle")}</h1>
              <p className="text-muted-foreground mb-6">
                {t("auth.forgot.sentDesc")}{' '}
                <span className="font-semibold text-foreground">{email}</span>.
              </p>
              <Button onClick={() => navigate("/login")} className="w-full">
                <ArrowLeft className="w-4 h-4" />
                {t("auth.forgot.backToLogin")}
              </Button>
            </div>
          ) : (
            <div>
              <h1 className="text-3xl font-bold text-foreground mb-2">{t("auth.forgot.title")}</h1>
              <p className="text-muted-foreground mb-8">{t("auth.forgot.subtitle")}</p>

              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <Label htmlFor="email">{t("auth.login.email")}</Label>
                  <div className="relative mt-1.5">
                    <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                    <Input
                      id="email"
                      type="email"
                      placeholder={t("auth.login.emailPlaceholder")}
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className={`pl-11 h-12 ${error ? "border-destructive" : ""}`}
                    />
                  </div>
                  {error && <p className="text-sm text-destructive mt-1.5">{error}</p>}
                </div>

                <Button type="submit" variant="accent" size="lg" className="w-full" disabled={isLoading}>
                  {isLoading ? t("auth.forgot.submitting") : t("auth.forgot.submit")}
                  {!isLoading && <ArrowRight className="w-5 h-5" />}
                </Button>
              </form>

              <p className="text-center text-muted-foreground mt-8">
                <Link to="/login" className="text-primary hover:text-primary/80 font-medium inline-flex items-center gap-2">
                  <ArrowLeft className="w-4 h-4" />
                  {t("auth.forgot.backToLogin")}
                </Link>
              </p>
            </div>
          )}
        </div>
      </div>

      {/* Right side */}
      <div className="hidden lg:flex flex-1 bg-gradient-to-br from-primary to-primary/80" />
    </div>
  );
};

export default ForgotPassword;
