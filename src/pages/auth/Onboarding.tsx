// src/pages/auth/Onboarding.tsx
import { useState, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { z } from "zod";
import { useTranslation } from "react-i18next";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  FileText,
  Building2,
  Upload,
  ArrowRight,
  ArrowLeft,
  Check,
  Image as ImageIcon,
} from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { useAuth } from "../../contexts/AuthContext";
import { saveCompanyProfile, uploadLogo } from "@/services/firestore";
import { doc, updateDoc } from "firebase/firestore";
import { db } from "@/lib/firebase";

const companySchema = z.object({
  companyName: z.string().trim().min(2).max(200),
  cui: z.string().trim().optional(),
  registrationNumber: z.string().trim().optional(),
  address: z.string().trim().optional(),
  bankAccount: z.string().trim().optional(),
  bankName: z.string().trim().optional(),
  currency: z.string(),
  vatRate: z.string(),
});

const Onboarding = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const { toast } = useToast();
  const { user } = useAuth();
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [step, setStep] = useState(1);
  const [isLoading, setIsLoading] = useState(false);

  const [companyName, setCompanyName] = useState("");
  const [cui, setCui] = useState("");
  const [registrationNumber, setRegistrationNumber] = useState("");
  const [address, setAddress] = useState("");
  const [bankAccount, setBankAccount] = useState("");
  const [bankName, setBankName] = useState("");
  const [currency, setCurrency] = useState("EUR");
  const [vatRate, setVatRate] = useState("19");
  const [logo, setLogo] = useState<string | null>(null);
  const [logoFile, setLogoFile] = useState<File | null>(null);

  const [errors, setErrors] = useState<Record<string, string>>({});

  const userName = user?.displayName || t("auth.onboarding.skipLink");

  const handleLogoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (file.size > 5 * 1024 * 1024) {
        toast({
          title: t("auth.onboarding.logoTooBig"),
          description: t("auth.onboarding.logoTooBigDesc"),
          variant: "destructive",
        });
        return;
      }
      setLogoFile(file);
      const reader = new FileReader();
      reader.onloadend = () => setLogo(reader.result as string);
      reader.readAsDataURL(file);
    }
  };

  const handleNext = () => {
    if (step === 1) {
      const result = companySchema.safeParse({
        companyName, cui, registrationNumber, address, bankAccount, bankName, currency, vatRate,
      });
      if (!result.success) {
        const fieldErrors: Record<string, string> = {};
        result.error.errors.forEach((err) => {
          if (err.path[0]) fieldErrors[err.path[0].toString()] = err.message;
        });
        setErrors(fieldErrors);
        return;
      }
      setErrors({});
    }
    setStep(step + 1);
  };

  const handleComplete = async () => {
    if (!user) return;
    setIsLoading(true);
    try {
      let logoUrl: string | undefined;
      if (logoFile) logoUrl = await uploadLogo(user.uid, logoFile);

      await saveCompanyProfile(user.uid, {
        companyName, cui, registrationNumber, address, bankAccount, bankName, currency, vatRate, logoUrl,
      });

      await updateDoc(doc(db, "users", user.uid), { hasCompletedOnboarding: true });

      toast({
        title: t("auth.onboarding.successTitle"),
        description: t("auth.onboarding.successDesc"),
      });
      navigate("/app");
    } catch (error) {
      console.error("Error completing onboarding:", error);
      toast({
        title: t("auth.onboarding.errorTitle"),
        description: t("auth.onboarding.errorDesc"),
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-8">
      <div className="w-full max-w-2xl">
        <div className="text-center mb-8">
          <div className="w-14 h-14 rounded-2xl bg-primary flex items-center justify-center mx-auto mb-6">
            <FileText className="w-7 h-7 text-primary-foreground" />
          </div>
          <h1 className="text-3xl font-bold text-foreground mb-2">
            {t("auth.onboarding.title", { name: userName })}
          </h1>
          <p className="text-muted-foreground">{t("auth.onboarding.subtitle")}</p>
        </div>

        {/* Step indicators */}
        <div className="flex items-center justify-center gap-3 mb-10">
          {[1, 2].map((s) => (
            <div key={s} className="flex items-center gap-3">
              <div
                className={`w-10 h-10 rounded-full flex items-center justify-center font-semibold transition-colors ${
                  s < step
                    ? "bg-success text-success-foreground"
                    : s === step
                    ? "bg-primary text-primary-foreground"
                    : "bg-muted text-muted-foreground"
                }`}
              >
                {s < step ? <Check className="w-5 h-5" /> : s}
              </div>
              {s < 2 && (
                <div className={`w-16 h-1 rounded-full ${s < step ? "bg-success" : "bg-muted"}`} />
              )}
            </div>
          ))}
        </div>

        <div className="bg-card rounded-2xl border border-border p-8">
          {step === 1 && (
            <div className="space-y-6">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
                  <Building2 className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <h2 className="text-xl font-semibold text-foreground">{t("auth.onboarding.step1Title")}</h2>
                  <p className="text-sm text-muted-foreground">{t("auth.onboarding.step1Subtitle")}</p>
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <div className="sm:col-span-2">
                  <Label htmlFor="companyName">{t("auth.onboarding.companyName")}</Label>
                  <Input
                    id="companyName"
                    placeholder={t("auth.onboarding.companyNamePlaceholder")}
                    value={companyName}
                    onChange={(e) => setCompanyName(e.target.value)}
                    className={`mt-1.5 ${errors.companyName ? "border-destructive" : ""}`}
                  />
                  {errors.companyName && (
                    <p className="text-sm text-destructive mt-1">{errors.companyName}</p>
                  )}
                </div>

                <div>
                  <Label htmlFor="cui">{t("auth.onboarding.cui")}</Label>
                  <Input
                    id="cui"
                    placeholder={t("auth.onboarding.cuiPlaceholder")}
                    value={cui}
                    onChange={(e) => setCui(e.target.value)}
                    className="mt-1.5"
                  />
                </div>

                <div>
                  <Label htmlFor="registrationNumber">{t("auth.onboarding.registrationNumber")}</Label>
                  <Input
                    id="registrationNumber"
                    placeholder={t("auth.onboarding.registrationNumberPlaceholder")}
                    value={registrationNumber}
                    onChange={(e) => setRegistrationNumber(e.target.value)}
                    className="mt-1.5"
                  />
                </div>

                <div className="sm:col-span-2">
                  <Label htmlFor="address">{t("auth.onboarding.address")}</Label>
                  <Input
                    id="address"
                    placeholder={t("auth.onboarding.addressPlaceholder")}
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    className="mt-1.5"
                  />
                </div>

                <div>
                  <Label htmlFor="bankAccount">{t("auth.onboarding.bankAccount")}</Label>
                  <Input
                    id="bankAccount"
                    placeholder={t("auth.onboarding.bankAccountPlaceholder")}
                    value={bankAccount}
                    onChange={(e) => setBankAccount(e.target.value)}
                    className="mt-1.5"
                  />
                </div>

                <div>
                  <Label htmlFor="bankName">{t("auth.onboarding.bankName")}</Label>
                  <Input
                    id="bankName"
                    placeholder={t("auth.onboarding.bankNamePlaceholder")}
                    value={bankName}
                    onChange={(e) => setBankName(e.target.value)}
                    className="mt-1.5"
                  />
                </div>

                <div>
                  <Label htmlFor="currency">{t("auth.onboarding.currency")}</Label>
                  <Select value={currency} onValueChange={setCurrency}>
                    <SelectTrigger className="mt-1.5">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="EUR">EUR (€)</SelectItem>
                      <SelectItem value="RON">RON (lei)</SelectItem>
                      <SelectItem value="USD">USD ($)</SelectItem>
                      <SelectItem value="GBP">GBP (£)</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <Label htmlFor="vatRate">{t("auth.onboarding.vatRate")}</Label>
                  <Select value={vatRate} onValueChange={setVatRate}>
                    <SelectTrigger className="mt-1.5">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="0">0%</SelectItem>
                      <SelectItem value="5">5%</SelectItem>
                      <SelectItem value="7">7%</SelectItem>
                      <SelectItem value="9">9%</SelectItem>
                      <SelectItem value="19">19%</SelectItem>
                      <SelectItem value="20">20%</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-6">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
                  <ImageIcon className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <h2 className="text-xl font-semibold text-foreground">{t("auth.onboarding.step2Title")}</h2>
                  <p className="text-sm text-muted-foreground">{t("auth.onboarding.step2Subtitle")}</p>
                </div>
              </div>

              <div
                className="border-2 border-dashed border-border rounded-2xl p-8 text-center hover:border-primary/50 transition-colors cursor-pointer"
                onClick={() => fileInputRef.current?.click()}
              >
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  onChange={handleLogoChange}
                  className="hidden"
                />
                {logo ? (
                  <div className="space-y-4">
                    <img src={logo} alt="Logo preview" className="max-h-32 mx-auto object-contain" />
                    <p className="text-sm text-muted-foreground">{t("auth.onboarding.logoChangeHint")}</p>
                  </div>
                ) : (
                  <div className="space-y-4">
                    <div className="w-16 h-16 rounded-2xl bg-muted flex items-center justify-center mx-auto">
                      <Upload className="w-8 h-8 text-muted-foreground" />
                    </div>
                    <div>
                      <p className="font-medium text-foreground">{t("auth.onboarding.logoUploadTitle")}</p>
                      <p className="text-sm text-muted-foreground mt-1">{t("auth.onboarding.logoUploadSubtitle")}</p>
                    </div>
                  </div>
                )}
              </div>

              <p className="text-sm text-muted-foreground text-center">{t("auth.onboarding.skipLogo")}</p>
            </div>
          )}

          <div className="flex items-center justify-between mt-8 pt-6 border-t border-border">
            {step > 1 ? (
              <Button variant="ghost" onClick={() => setStep(step - 1)}>
                <ArrowLeft className="w-4 h-4" />
                {t("common.back")}
              </Button>
            ) : (
              <div />
            )}

            {step < 2 ? (
              <Button variant="accent" onClick={handleNext}>
                {t("common.next")}
                <ArrowRight className="w-4 h-4" />
              </Button>
            ) : (
              <Button variant="accent" onClick={handleComplete} disabled={isLoading}>
                {isLoading ? t("auth.onboarding.finishing") : t("common.finish")}
                {!isLoading && <Check className="w-4 h-4" />}
              </Button>
            )}
          </div>
        </div>

        <p className="text-center text-sm text-muted-foreground mt-6">
          {t("auth.onboarding.skipAll")}{" "}
          <button onClick={() => navigate("/app")} className="text-primary hover:text-primary/80">
            {t("auth.onboarding.skipLink")}
          </button>
        </p>
      </div>
    </div>
  );
};

export default Onboarding;