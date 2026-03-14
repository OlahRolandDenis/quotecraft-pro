// src/pages/Checkout.tsx
import { useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { CreditCard, Lock, ArrowLeft, Check } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { useAuth } from "@/contexts/AuthContext";
import { updateUserPlan } from "@/services/firestore";
import Navbar from "@/components/landing/Navbar";
import Footer from "@/components/landing/Footer";

const Checkout = () => {
  const { t } = useTranslation();
  const location = useLocation();
  const navigate = useNavigate();
  const { toast } = useToast();
  const { user } = useAuth();

  const plan = location.state?.plan || "pro";
  const price = location.state?.price || "9";

  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({
    cardName: "",
    cardNumber: "",
    expiry: "",
    cvc: "",
    email: user?.email || "",
  });

  // Dacă nu există plan în state, redirecționează la pricing
  useEffect(() => {
    if (!location.state?.plan) {
      navigate("/pricing");
    }
  }, [location.state, navigate]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) {
      toast({
        title: t("common.error"),
        description: "Trebuie să fii autentificat",
        variant: "destructive",
      });
      navigate("/login");
      return;
    }

    setLoading(true);

    // Simulăm o procesare de 1.5 secunde
    setTimeout(async () => {
      try {
        // Actualizăm planul utilizatorului în Firestore
        const periodEnd = new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString(); // +30 zile
        await updateUserPlan(user.uid, plan as 'pro' | 'business', periodEnd);

        toast({
          title: t("checkout.orderConfirmed", "Plată reușită!"),
          description: t("checkout.orderConfirmedDesc", "Planul tău a fost activat. Poți începe să creezi oferte nelimitate."),
          duration: 5000,
        });

        // Redirecționează către app
        setTimeout(() => navigate("/app"), 2000);
      } catch (error) {
        console.error("Eroare la upgrade:", error);
        toast({
          title: t("common.error"),
          description: "Nu s-a putut activa planul. Încearcă din nou.",
          variant: "destructive",
        });
      } finally {
        setLoading(false);
      }
    }, 1500);
  };

  const planDetails = {
    pro: {
      name: t("pricing.plans.pro.name"),
      price: "9€",
      period: t("pricing.monthly"),
      features: [
        t("checkout.features.unlimitedOffers"),
        t("checkout.features.premiumTemplates"),
        t("checkout.features.noWatermark"),
        t("checkout.features.saveClients"),
        t("checkout.features.customColors"),
        t("checkout.features.duplicateOffers"),
      ],
    },
    business: {
      name: t("pricing.plans.business.name"),
      price: "29€",
      period: t("pricing.monthly"),
      features: [
        t("checkout.features.allPro"),
        t("checkout.features.multipleUsers"),
        t("checkout.features.advancedReports"),
        t("checkout.features.prioritySupport"),
        t("checkout.features.apiAccess"),
        t("checkout.features.customIntegrations"),
      ],
    },
  };

  const details = planDetails[plan as keyof typeof planDetails] || planDetails.pro;

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <main className="pt-32 pb-20">
        <div className="section-container max-w-4xl">
          {/* Back link */}
          <button
            onClick={() => navigate("/pricing")}
            className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors mb-8"
          >
            <ArrowLeft className="w-4 h-4" />
            {t("common.backToPlans")}
          </button>

          <div className="text-center mb-12">
            <h1 className="text-4xl font-bold text-foreground mb-4">{t("checkout.title")}</h1>
            <p className="text-lg text-muted-foreground">
              {t("checkout.subtitle")
                .replace("{{plan}}", details.name)
                .replace("{{price}}", details.price)
                .replace("{{period}}", details.period)}
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-8">
            {/* Order Summary */}
            <div className="bg-card rounded-2xl border border-border p-8">
              <h2 className="text-xl font-bold text-foreground mb-6">{t("checkout.orderSummary")}</h2>

              <div className="space-y-4 mb-8">
                <div className="flex justify-between items-center pb-4 border-b border-border">
                  <div>
                    <p className="font-medium text-foreground">{t("checkout.planName", { name: details.name })}</p>
                    <p className="text-sm text-muted-foreground">{t("checkout.subscription")}</p>
                  </div>
                  <p className="font-bold text-primary text-lg">{details.price}</p>
                </div>

                <div className="space-y-2">
                  <p className="font-medium text-foreground mb-2">{t("checkout.includes")}</p>
                  {details.features.map((feature, index) => (
                    <div key={index} className="flex items-center gap-2">
                      <Check className="w-4 h-4 text-success flex-shrink-0" />
                      <span className="text-sm text-muted-foreground">{feature}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex justify-between items-center pt-6 border-t border-border">
                <span className="text-lg font-semibold text-foreground">{t("checkout.monthlyTotal")}</span>
                <span className="text-2xl font-bold text-primary">{details.price}</span>
              </div>
            </div>

            {/* Card Payment Form */}
            <div className="bg-card rounded-2xl border border-border p-8">
              <h2 className="text-xl font-bold text-foreground mb-6">{t("checkout.paymentMethod")}</h2>

              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <Label htmlFor="email">{t("checkout.emailLabel")}</Label>
                  <Input
                    id="email"
                    type="email"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    className="mt-1.5"
                    placeholder={t("checkout.emailPlaceholder")}
                    required
                  />
                </div>

                <div>
                  <Label htmlFor="cardName">{t("checkout.cardName", "Numele de pe card")}</Label>
                  <Input
                    id="cardName"
                    placeholder="Ion Popescu"
                    value={form.cardName}
                    onChange={(e) => setForm({ ...form, cardName: e.target.value })}
                    className="mt-1.5"
                    required
                  />
                </div>

                <div>
                  <Label htmlFor="cardNumber">{t("checkout.cardNumber", "Numărul cardului")}</Label>
                  <Input
                    id="cardNumber"
                    placeholder="1234 5678 9012 3456"
                    value={form.cardNumber}
                    onChange={(e) => setForm({ ...form, cardNumber: e.target.value })}
                    className="mt-1.5"
                    required
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="expiry">{t("checkout.expiry", "Data expirării")}</Label>
                    <Input
                      id="expiry"
                      placeholder="MM/AA"
                      value={form.expiry}
                      onChange={(e) => setForm({ ...form, expiry: e.target.value })}
                      className="mt-1.5"
                      required
                    />
                  </div>
                  <div>
                    <Label htmlFor="cvc">CVC</Label>
                    <Input
                      id="cvc"
                      placeholder="123"
                      value={form.cvc}
                      onChange={(e) => setForm({ ...form, cvc: e.target.value })}
                      className="mt-1.5"
                      required
                    />
                  </div>
                </div>

                <div className="text-xs text-muted-foreground flex items-center gap-1">
                  <Lock className="w-3 h-3" />
                  {t("checkout.secure", "Plată securizată – nu stocăm datele cardului tău.")}
                </div>

                <Button type="submit" variant="accent" size="lg" className="w-full" disabled={loading}>
                  {loading ? t("checkout.processing", "Se procesează...") : t("checkout.pay", "Plătește {{price}}", { price: details.price })}
                </Button>

                <p className="text-xs text-muted-foreground text-center">
                  {t("checkout.terms")}{" "}
                  <a href="/terms" className="text-primary hover:underline">
                    {t("checkout.termsLink")}
                  </a>
                  .
                </p>
              </form>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Checkout;