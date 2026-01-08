import { useState, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { z } from "zod";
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
  Image as ImageIcon
} from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const companySchema = z.object({
  companyName: z.string().trim().min(2, { message: "Numele firmei este obligatoriu" }).max(200),
  cui: z.string().trim().optional(),
  registrationNumber: z.string().trim().optional(),
  address: z.string().trim().optional(),
  bankAccount: z.string().trim().optional(),
  bankName: z.string().trim().optional(),
  currency: z.string(),
  vatRate: z.string(),
});

const Onboarding = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const fileInputRef = useRef<HTMLInputElement>(null);
  
  const [step, setStep] = useState(1);
  const [isLoading, setIsLoading] = useState(false);
  
  // Company data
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

  const userName = localStorage.getItem("onboarding_user_name") || "utilizator";

  const handleLogoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (file.size > 5 * 1024 * 1024) {
        toast({
          title: "Fișier prea mare",
          description: "Logo-ul trebuie să fie mai mic de 5MB.",
          variant: "destructive",
        });
        return;
      }
      
      setLogoFile(file);
      const reader = new FileReader();
      reader.onloadend = () => {
        setLogo(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleNext = () => {
    if (step === 1) {
      const result = companySchema.safeParse({
        companyName,
        cui,
        registrationNumber,
        address,
        bankAccount,
        bankName,
        currency,
        vatRate,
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

  const handleBack = () => {
    setStep(step - 1);
  };

  const handleComplete = () => {
    setIsLoading(true);
    
    // Save company profile to localStorage (will be replaced with database)
    const companyProfile = {
      companyName,
      cui,
      registrationNumber,
      address,
      bankAccount,
      bankName,
      currency,
      vatRate,
      logo,
    };
    localStorage.setItem("company_profile", JSON.stringify(companyProfile));
    localStorage.removeItem("onboarding_user_name");
    
    setTimeout(() => {
      setIsLoading(false);
      toast({
        title: "Profil completat!",
        description: "Ești gata să creezi prima ta ofertă.",
      });
      navigate("/app");
    }, 1000);
  };

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-8">
      <div className="w-full max-w-2xl">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="w-14 h-14 rounded-2xl bg-primary flex items-center justify-center mx-auto mb-6">
            <FileText className="w-7 h-7 text-primary-foreground" />
          </div>
          <h1 className="text-3xl font-bold text-foreground mb-2">
            Bun venit, {userName}! 👋
          </h1>
          <p className="text-muted-foreground">
            Să configurăm profilul firmei tale pentru a genera oferte personalizate.
          </p>
        </div>

        {/* Progress */}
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

        {/* Step Content */}
        <div className="bg-card rounded-2xl border border-border p-8">
          {step === 1 && (
            <div className="space-y-6">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
                  <Building2 className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <h2 className="text-xl font-semibold text-foreground">Date firmă</h2>
                  <p className="text-sm text-muted-foreground">Acestea vor apărea pe ofertele tale</p>
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <div className="sm:col-span-2">
                  <Label htmlFor="companyName">Nume firmă *</Label>
                  <Input
                    id="companyName"
                    placeholder="ex: TechSolutions SRL"
                    value={companyName}
                    onChange={(e) => setCompanyName(e.target.value)}
                    className={`mt-1.5 ${errors.companyName ? "border-destructive" : ""}`}
                  />
                  {errors.companyName && (
                    <p className="text-sm text-destructive mt-1">{errors.companyName}</p>
                  )}
                </div>

                <div>
                  <Label htmlFor="cui">CUI / CIF</Label>
                  <Input
                    id="cui"
                    placeholder="ex: RO12345678"
                    value={cui}
                    onChange={(e) => setCui(e.target.value)}
                    className="mt-1.5"
                  />
                </div>

                <div>
                  <Label htmlFor="registrationNumber">Nr. Reg. Comerț</Label>
                  <Input
                    id="registrationNumber"
                    placeholder="ex: J40/123/2020"
                    value={registrationNumber}
                    onChange={(e) => setRegistrationNumber(e.target.value)}
                    className="mt-1.5"
                  />
                </div>

                <div className="sm:col-span-2">
                  <Label htmlFor="address">Adresă</Label>
                  <Input
                    id="address"
                    placeholder="ex: Str. Exemplu nr. 10, București"
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    className="mt-1.5"
                  />
                </div>

                <div>
                  <Label htmlFor="bankAccount">IBAN</Label>
                  <Input
                    id="bankAccount"
                    placeholder="ex: RO49AAAA1B31007593840000"
                    value={bankAccount}
                    onChange={(e) => setBankAccount(e.target.value)}
                    className="mt-1.5"
                  />
                </div>

                <div>
                  <Label htmlFor="bankName">Bancă</Label>
                  <Input
                    id="bankName"
                    placeholder="ex: Banca Transilvania"
                    value={bankName}
                    onChange={(e) => setBankName(e.target.value)}
                    className="mt-1.5"
                  />
                </div>

                <div>
                  <Label htmlFor="currency">Monedă principală</Label>
                  <Select value={currency} onValueChange={setCurrency}>
                    <SelectTrigger className="mt-1.5">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="EUR">EUR (€)</SelectItem>
                      <SelectItem value="RON">RON (lei)</SelectItem>
                      <SelectItem value="USD">USD ($)</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <Label htmlFor="vatRate">TVA standard</Label>
                  <Select value={vatRate} onValueChange={setVatRate}>
                    <SelectTrigger className="mt-1.5">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="0">0% (scutit TVA)</SelectItem>
                      <SelectItem value="5">5%</SelectItem>
                      <SelectItem value="9">9%</SelectItem>
                      <SelectItem value="19">19%</SelectItem>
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
                  <h2 className="text-xl font-semibold text-foreground">Logo firmă</h2>
                  <p className="text-sm text-muted-foreground">Adaugă logo-ul tău pentru oferte branduite</p>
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
                    <img 
                      src={logo} 
                      alt="Logo preview" 
                      className="max-h-32 mx-auto object-contain"
                    />
                    <p className="text-sm text-muted-foreground">
                      Click pentru a schimba logo-ul
                    </p>
                  </div>
                ) : (
                  <div className="space-y-4">
                    <div className="w-16 h-16 rounded-2xl bg-muted flex items-center justify-center mx-auto">
                      <Upload className="w-8 h-8 text-muted-foreground" />
                    </div>
                    <div>
                      <p className="font-medium text-foreground">
                        Click pentru a încărca logo-ul
                      </p>
                      <p className="text-sm text-muted-foreground mt-1">
                        PNG, JPG sau SVG (max. 5MB)
                      </p>
                    </div>
                  </div>
                )}
              </div>

              <p className="text-sm text-muted-foreground text-center">
                Poți sări peste acest pas și adăuga logo-ul mai târziu din Setări.
              </p>
            </div>
          )}

          {/* Actions */}
          <div className="flex items-center justify-between mt-8 pt-6 border-t border-border">
            {step > 1 ? (
              <Button variant="ghost" onClick={handleBack}>
                <ArrowLeft className="w-4 h-4" />
                Înapoi
              </Button>
            ) : (
              <div />
            )}
            
            {step < 2 ? (
              <Button variant="accent" onClick={handleNext}>
                Continuă
                <ArrowRight className="w-4 h-4" />
              </Button>
            ) : (
              <Button variant="accent" onClick={handleComplete} disabled={isLoading}>
                {isLoading ? "Se finalizează..." : "Finalizează"}
                {!isLoading && <Check className="w-4 h-4" />}
              </Button>
            )}
          </div>
        </div>

        {/* Skip link */}
        <p className="text-center text-sm text-muted-foreground mt-6">
          Vrei să configurezi mai târziu?{" "}
          <button 
            onClick={() => navigate("/app")} 
            className="text-primary hover:text-primary/80"
          >
            Sari peste
          </button>
        </p>
      </div>
    </div>
  );
};

export default Onboarding;
