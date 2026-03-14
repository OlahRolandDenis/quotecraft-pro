// src/pages/auth/Signup.tsx
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { z } from "zod";
import { useTranslation } from "react-i18next";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { FileText, Mail, Lock, User, ArrowRight, Eye, EyeOff, Check } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { useAuth } from "../../contexts/AuthContext";
import LanguageSelector from "@/components/LanguageSelector";

const Signup = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const { toast } = useToast();
  const { signup } = useAuth();
  
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [acceptTerms, setAcceptTerms] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isLoading, setIsLoading] = useState(false);

  const signupSchema = z.object({
    name: z.string().trim().min(2, t("auth.signup.nameMin")).max(100),
    email: z.string().trim().email(t("auth.signup.emailInvalid")),
    password: z.string()
      .min(8, t("auth.signup.passwordMin"))
      .regex(/[A-Z]/, t("auth.signup.passwordUppercase"))
      .regex(/[0-9]/, t("auth.signup.passwordNumber"))
      .regex(/[^A-Za-z0-9]/, t("auth.signup.passwordSpecial")),
    confirmPassword: z.string(),
    acceptTerms: z.boolean().refine((val) => val === true, {
      message: t("auth.signup.mustAcceptTerms"),
    }),
  }).refine((data) => data.password === data.confirmPassword, {
    message: t("auth.signup.passwordMismatch"),
    path: ["confirmPassword"],
  });

  const passwordStrength = () => {
    let strength = 0;
    if (password.length >= 8) strength++;
    if (/[A-Z]/.test(password)) strength++;
    if (/[0-9]/.test(password)) strength++;
    if (/[^A-Za-z0-9]/.test(password)) strength++;
    return strength;
  };

  const passwordRequirements = [
    { label: t("auth.signup.passwordMin"), met: password.length >= 8 },
    { label: t("auth.signup.passwordUppercase"), met: /[A-Z]/.test(password) },
    { label: t("auth.signup.passwordNumber"), met: /[0-9]/.test(password) },
    { label: t("auth.signup.passwordSpecial"), met: /[^A-Za-z0-9]/.test(password) },
  ];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrors({});

    const result = signupSchema.safeParse({ name, email, password, confirmPassword, acceptTerms });
    
    if (!result.success) {
      const fieldErrors: Record<string, string> = {};
      result.error.errors.forEach((err) => {
        if (err.path[0]) fieldErrors[err.path[0].toString()] = err.message;
      });
      setErrors(fieldErrors);
      return;
    }

    setIsLoading(true);
    
    try {
      await signup(email, password, name);
      toast({
        title: t("auth.signup.successTitle"),
        description: t("auth.signup.verifyEmailSent"),
      });
      navigate("/verify-email");
    } catch (error: any) {
      let errorMessage = t("auth.signup.errorGeneric");
      
      if (error.code === "auth/email-already-in-use") {
        errorMessage = t("auth.signup.errorEmailInUse");
      } else if (error.code === "auth/weak-password") {
        errorMessage = t("auth.signup.errorWeakPassword");
      }
      
      toast({
        title: t("auth.signup.errorTitle"),
        description: errorMessage,
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  const strength = passwordStrength();

  return (
    <div className="min-h-screen bg-background flex">
      {/* Language selector */}
      <div className="fixed top-4 right-4 z-50">
        <LanguageSelector variant="outline" />
      </div>

      {/* Left side - Form */}
      <div className="flex-1 flex items-center justify-center p-8">
        <div className="w-full max-w-md">
          {/* Logo */}
          <Link to="/" className="inline-flex items-center gap-2 mb-8">
            <div className="w-10 h-10 rounded-xl bg-primary flex items-center justify-center">
              <FileText className="w-5 h-5 text-primary-foreground" />
            </div>
            <span className="text-2xl font-bold text-foreground">OfferCraft</span>
          </Link>

          <h1 className="text-3xl font-bold text-foreground mb-2">{t("auth.signup.title")}</h1>
          <p className="text-muted-foreground mb-8">{t("auth.signup.subtitle")}</p>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <Label htmlFor="name">{t("auth.signup.name")}</Label>
              <div className="relative mt-1.5">
                <User className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                <Input
                  id="name"
                  type="text"
                  placeholder={t("auth.signup.namePlaceholder")}
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className={`pl-11 h-12 ${errors.name ? "border-destructive" : ""}`}
                />
              </div>
              {errors.name && (
                <p className="text-sm text-destructive mt-1.5">{errors.name}</p>
              )}
            </div>

            <div>
              <Label htmlFor="email">{t("auth.signup.email")}</Label>
              <div className="relative mt-1.5">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                <Input
                  id="email"
                  type="email"
                  placeholder={t("auth.signup.emailPlaceholder")}
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className={`pl-11 h-12 ${errors.email ? "border-destructive" : ""}`}
                />
              </div>
              {errors.email && (
                <p className="text-sm text-destructive mt-1.5">{errors.email}</p>
              )}
            </div>

            <div>
              <Label htmlFor="password">{t("auth.signup.password")}</Label>
              <div className="relative mt-1.5">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                <Input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  placeholder={t("auth.signup.passwordPlaceholder")}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className={`pl-11 pr-11 h-12 ${errors.password ? "border-destructive" : ""}`}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                >
                  {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                </button>
              </div>
              {password && (
                <div className="mt-3 space-y-1.5">
                  <div className="flex gap-1 mb-1">
                    {[1, 2, 3, 4].map((level) => (
                      <div
                        key={level}
                        className={`h-1.5 flex-1 rounded-full transition-colors ${
                          strength >= level
                            ? level <= 1 ? "bg-destructive" : level <= 2 ? "bg-warning" : "bg-success"
                            : "bg-muted"
                        }`}
                      />
                    ))}
                  </div>
                  <div className="space-y-1">
                    {passwordRequirements.map((req, i) => (
                      <div key={i} className="flex items-center gap-2">
                        <div className={`w-4 h-4 rounded-full flex items-center justify-center flex-shrink-0 transition-colors ${
                          req.met ? "bg-success" : "bg-muted"
                        }`}>
                          {req.met && <Check className="w-2.5 h-2.5 text-white" />}
                        </div>
                        <span className={`text-xs transition-colors ${req.met ? "text-success" : "text-muted-foreground"}`}>
                          {req.label}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
              {errors.password && (
                <p className="text-sm text-destructive mt-1.5">{errors.password}</p>
              )}
            </div>

            <div>
              <Label htmlFor="confirmPassword">{t("auth.signup.confirmPassword")}</Label>
              <div className="relative mt-1.5">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                <Input
                  id="confirmPassword"
                  type={showPassword ? "text" : "password"}
                  placeholder={t("auth.signup.passwordPlaceholder")}
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  className={`pl-11 h-12 ${errors.confirmPassword ? "border-destructive" : ""}`}
                />
                {confirmPassword && password === confirmPassword && (
                  <Check className="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-success" />
                )}
              </div>
              {errors.confirmPassword && (
                <p className="text-sm text-destructive mt-1.5">{errors.confirmPassword}</p>
              )}
            </div>

            <div className="flex items-start gap-3">
              <Checkbox
                id="terms"
                checked={acceptTerms}
                onCheckedChange={(checked) => setAcceptTerms(checked as boolean)}
                className="mt-0.5"
              />
              <Label htmlFor="terms" className="text-sm text-muted-foreground font-normal cursor-pointer">
                {t("auth.signup.acceptTerms")}{" "}
                <Link to="/terms" className="text-primary hover:text-primary/80">
                  {t("auth.signup.terms")}
                </Link>{" "}
                {t("auth.signup.and")}{" "}
                <Link to="/privacy" className="text-primary hover:text-primary/80">
                  {t("auth.signup.privacy")}
                </Link>
              </Label>
            </div>
            {errors.acceptTerms && (
              <p className="text-sm text-destructive -mt-3">{errors.acceptTerms}</p>
            )}

            <Button 
              type="submit" 
              variant="accent" 
              size="lg" 
              className="w-full"
              disabled={isLoading}
            >
              {isLoading ? t("auth.signup.submitting") : t("auth.signup.submit")}
              {!isLoading && <ArrowRight className="w-5 h-5" />}
            </Button>
          </form>

          <p className="text-center text-muted-foreground mt-8">
            {t("auth.signup.hasAccount")}{" "}
            <Link to="/login" className="text-primary hover:text-primary/80 font-medium">
              {t("auth.signup.loginLink")}
            </Link>
          </p>
        </div>
      </div>

      {/* Right side - Decorative */}
      <div className="hidden lg:flex flex-1 bg-gradient-to-br from-primary to-primary/80 items-center justify-center p-12">
        <div className="max-w-md">
          <h2 className="text-3xl font-bold text-white mb-8">
            {t("auth.signup.benefits.title")}
          </h2>
          <div className="space-y-6">
            {[
              t("auth.signup.benefits.b1"),
              t("auth.signup.benefits.b2"),
              t("auth.signup.benefits.b3"),
              t("auth.signup.benefits.b4"),
              t("auth.signup.benefits.b5"),
            ].map((benefit, index) => (
              <div key={index} className="flex items-center gap-4">
                <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center flex-shrink-0">
                  <Check className="w-5 h-5 text-white" />
                </div>
                <p className="text-white/90">{benefit}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Signup;