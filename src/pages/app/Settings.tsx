// src/pages/app/Settings.tsx
import { useState, useEffect, useRef } from "react";
import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router-dom";
import { changeLanguage } from "@/i18n/config";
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
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { Upload, Loader2, Globe, Lock, LogOut, Eye, EyeOff } from "lucide-react";
import AppLayout from "@/components/app/AppLayout";
import { useToast } from "@/hooks/use-toast";
import { useAuth } from "@/contexts/AuthContext";
import { getCompanyProfile, saveCompanyProfile, uploadLogo } from "@/services/firestore";
import { EmailAuthProvider, reauthenticateWithCredential, updatePassword } from "firebase/auth";
import { auth } from "@/lib/firebase";

const Settings = () => {
  const { t, i18n } = useTranslation();
  const { toast } = useToast();
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  // Password dialog state
  const [showPasswordDialog, setShowPasswordDialog] = useState(false);
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [savingPassword, setSavingPassword] = useState(false);
  const [showCurrentPw, setShowCurrentPw] = useState(false);
  const [showNewPw, setShowNewPw] = useState(false);

  const [companyName, setCompanyName] = useState("");
  const [cui, setCui] = useState("");
  const [registrationNumber, setRegistrationNumber] = useState("");
  const [address, setAddress] = useState("");
  const [bankAccount, setBankAccount] = useState("");
  const [bankName, setBankName] = useState("");
  const [currency, setCurrency] = useState("EUR");
  const [vatRate, setVatRate] = useState("19");
  const [logoUrl, setLogoUrl] = useState<string | null>(null);
  const [logoFile, setLogoFile] = useState<File | null>(null);

  useEffect(() => {
    loadProfile();
  }, [user]);

  const loadProfile = async () => {
    if (!user) return;
    try {
      setLoading(true);
      const profile = await getCompanyProfile(user.uid);
      if (profile) {
        setCompanyName(profile.companyName || "");
        setCui(profile.cui || "");
        setRegistrationNumber(profile.registrationNumber || "");
        setAddress(profile.address || "");
        setBankAccount(profile.bankAccount || "");
        setBankName(profile.bankName || "");
        setCurrency(profile.currency || "EUR");
        setVatRate(profile.vatRate || "19");
        setLogoUrl(profile.logoUrl || null);
      }
    } catch (error) {
      console.error("Error loading profile:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleLogoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (file.size > 5 * 1024 * 1024) {
        toast({ title: t("common.error"), description: "Max 5MB", variant: "destructive" });
        return;
      }
      setLogoFile(file);
      const reader = new FileReader();
      reader.onloadend = () => setLogoUrl(reader.result as string);
      reader.readAsDataURL(file);
    }
  };

  const handleSave = async () => {
    if (!user) return;
    setSaving(true);
    try {
      let newLogoUrl = logoUrl;
      if (logoFile) newLogoUrl = await uploadLogo(user.uid, logoFile);

      await saveCompanyProfile(user.uid, {
        companyName, cui, registrationNumber, address, bankAccount, bankName,
        currency, vatRate, logoUrl: newLogoUrl || undefined,
      });

      toast({
        title: t("settings.saveSuccess"),
        description: t("settings.saveSuccessDesc"),
      });
    } catch (error) {
      toast({ title: t("common.error"), description: t("settings.saveError"), variant: "destructive" });
    } finally {
      setSaving(false);
    }
  };

  const handleLanguageChange = (lang: "ro" | "en" | "de") => {
    changeLanguage(lang);
  };

  const handlePasswordChange = async () => {
    if (newPassword !== confirmPassword) {
      toast({ title: t('common.error'), description: t('settings.security.errorMismatch'), variant: 'destructive' });
      return false;
    }
    if (newPassword.length < 8) {
      toast({ title: t('common.error'), description: t('auth.signup.passwordMin'), variant: 'destructive' });
      return false;
    }
    if (!user?.email) return false;

    setSavingPassword(true);
    try {
      const credential = EmailAuthProvider.credential(user.email, currentPassword);
      await reauthenticateWithCredential(auth.currentUser!, credential);
      await updatePassword(auth.currentUser!, newPassword);
      setCurrentPassword('');
      setNewPassword('');
      setConfirmPassword('');
      toast({
        title: t('settings.security.successTitle'),
        description: t('settings.security.successDesc'),
      });
      return true;
    } catch (error: any) {
      const msg =
        error.code === 'auth/wrong-password' || error.code === 'auth/invalid-credential'
          ? t('settings.security.errorWrongPassword')
          : t('settings.security.errorGeneric');
      toast({ title: t('common.error'), description: msg, variant: 'destructive' });
      return false;
    } finally {
      setSavingPassword(false);
    }
  };

  const handleLogout = async () => {
    await logout();
    navigate('/login');
  };

  if (loading) {
    return (
      <AppLayout>
        <div className="flex items-center justify-center h-[60vh]">
          <Loader2 className="w-8 h-8 animate-spin text-primary" />
        </div>
      </AppLayout>
    );
  }

  return (
    <AppLayout>
      {/* Adăugăm pb-24 ca să nu fie conținut ascuns sub bara sticky */}
      <div className="p-6 lg:p-8 max-w-3xl pb-24">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-2xl lg:text-3xl font-bold text-foreground">{t("settings.title")}</h1>
          <p className="text-muted-foreground mt-1">{t("settings.subtitle")}</p>
        </div>

        <div className="space-y-8">
          {/* Language Selector */}
          <div className="bg-card rounded-xl border border-border p-6">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
                <Globe className="w-5 h-5 text-primary" />
              </div>
              <div>
                <h2 className="text-lg font-semibold text-foreground">{t("settings.language")}</h2>
                <p className="text-sm text-muted-foreground">{t("settings.languageDesc")}</p>
              </div>
            </div>
            <div className="flex gap-3 flex-wrap">
              {(["ro", "en", "de"] as const).map((lang) => {
                const labels = { ro: "🇷🇴 Română", en: "🇬🇧 English", de: "🇩🇪 Deutsch" };
                return (
                  <button
                    key={lang}
                    onClick={() => handleLanguageChange(lang)}
                    className={`px-4 py-2 rounded-lg border text-sm font-medium transition-colors ${
                      i18n.language === lang
                        ? "bg-primary text-primary-foreground border-primary"
                        : "bg-card text-foreground border-border hover:bg-secondary"
                    }`}
                  >
                    {labels[lang]}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Company Profile */}
          <div className="bg-card rounded-xl border border-border p-6">
            <h2 className="text-lg font-semibold text-foreground mb-1">{t("settings.companyProfile")}</h2>
            <p className="text-sm text-muted-foreground mb-6">{t("settings.companyProfileDesc")}</p>

            <div className="grid sm:grid-cols-2 gap-4">
              <div className="sm:col-span-2">
                <Label htmlFor="companyName">{t("settings.companyName")}</Label>
                <Input
                  id="companyName"
                  value={companyName}
                  onChange={(e) => setCompanyName(e.target.value)}
                  className="mt-1.5"
                />
              </div>
              <div>
                <Label htmlFor="cui">{t("settings.cui")}</Label>
                <Input id="cui" value={cui} onChange={(e) => setCui(e.target.value)} className="mt-1.5" />
              </div>
              <div>
                <Label htmlFor="reg">{t("settings.registrationNumber")}</Label>
                <Input id="reg" value={registrationNumber} onChange={(e) => setRegistrationNumber(e.target.value)} className="mt-1.5" />
              </div>
              <div className="sm:col-span-2">
                <Label htmlFor="address">{t("settings.address")}</Label>
                <Input id="address" value={address} onChange={(e) => setAddress(e.target.value)} className="mt-1.5" />
              </div>
              <div>
                <Label htmlFor="bankAccount">{t("settings.bankAccount")}</Label>
                <Input id="bankAccount" value={bankAccount} onChange={(e) => setBankAccount(e.target.value)} className="mt-1.5" />
              </div>
              <div>
                <Label htmlFor="bankName">{t("settings.bankName")}</Label>
                <Input id="bankName" value={bankName} onChange={(e) => setBankName(e.target.value)} className="mt-1.5" />
              </div>
              <div>
                <Label>{t("settings.currency")}</Label>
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
                <Label>{t("settings.vatRate")}</Label>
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

          {/* Logo */}
          <div className="bg-card rounded-xl border border-border p-6">
            <h2 className="text-lg font-semibold text-foreground mb-1">{t("settings.logo")}</h2>
            <p className="text-sm text-muted-foreground mb-6">{t("settings.logoDesc")}</p>

            <div className="flex items-center gap-6">
              {logoUrl ? (
                <img src={logoUrl} alt="Logo" className="w-24 h-24 object-contain rounded-xl border border-border p-2" />
              ) : (
                <div className="w-24 h-24 rounded-xl border-2 border-dashed border-border flex items-center justify-center">
                  <Upload className="w-8 h-8 text-muted-foreground" />
                </div>
              )}
              <div className="space-y-2">
                <Button variant="outline" onClick={() => fileInputRef.current?.click()}>
                  {logoUrl ? t("settings.changeLogo") : t("settings.uploadLogo")}
                </Button>
                {logoUrl && (
                  <Button variant="ghost" className="text-destructive hover:text-destructive block" onClick={() => setLogoUrl(null)}>
                    {t("settings.removeLogo")}
                  </Button>
                )}
                <input ref={fileInputRef} type="file" accept="image/*" onChange={handleLogoChange} className="hidden" />
              </div>
            </div>
          </div>

          {/* ─── Security — Change Password (dialog, nu inline) ────────── */}
          <div className="bg-card rounded-xl border border-border p-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
                  <Lock className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <h2 className="text-lg font-semibold text-foreground">{t('settings.security.title')}</h2>
                  <p className="text-sm text-muted-foreground">{t('settings.security.subtitle')}</p>
                </div>
              </div>
              <Button variant="outline" onClick={() => setShowPasswordDialog(true)}>
                {t('settings.security.savePassword', 'Change password')}
              </Button>
            </div>
          </div>

          {/* ─── Account — Logout ────────────────────────────────────────── */}
          <div className="bg-card rounded-xl border border-border p-6">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-xl bg-destructive/10 flex items-center justify-center">
                <LogOut className="w-5 h-5 text-destructive" />
              </div>
              <div>
                <h2 className="text-lg font-semibold text-foreground">{t('settings.account.title')}</h2>
                <p className="text-sm text-muted-foreground">{t('settings.account.subtitle')}</p>
              </div>
            </div>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-foreground">{t('settings.account.logout')}</p>
                <p className="text-sm text-muted-foreground">{t('settings.account.logoutDesc')}</p>
              </div>
              <Button
                variant="outline"
                className="text-destructive border-destructive/30 hover:bg-destructive/10"
                onClick={handleLogout}
              >
                <LogOut className="w-4 h-4" />
                {t('settings.account.logoutButton')}
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* ─── Sticky Save Bar ─────────────────────────────────────────────── */}
      <div className="fixed bottom-0 left-0 right-0 z-50 bg-background/95 backdrop-blur-sm border-t border-border">
        <div className="max-w-3xl mx-auto px-6 lg:px-8 py-4 flex items-center justify-between">
          <p className="text-sm text-muted-foreground hidden sm:block">
            {t('settings.unsavedChanges', 'Save your changes before leaving.')}
          </p>
          <Button variant="accent" size="lg" onClick={handleSave} disabled={saving} className="ml-auto min-w-[160px]">
            {saving ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin mr-2" />
                {t("settings.saving")}
              </>
            ) : (
              t("settings.saveChanges")
            )}
          </Button>
        </div>
      </div>

      {/* ─── Password Dialog ─────────────────────────────────────────────── */}
      <Dialog open={showPasswordDialog} onOpenChange={(open) => {
        setShowPasswordDialog(open);
        if (!open) {
          setCurrentPassword('');
          setNewPassword('');
          setConfirmPassword('');
          setShowCurrentPw(false);
          setShowNewPw(false);
        }
      }}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <Lock className="w-5 h-5" />
              {t('settings.security.title')}
            </DialogTitle>
            <DialogDescription>
              {t('settings.security.subtitle')}
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-4 py-2">
            <div>
              <Label htmlFor="dlg-currentPw">{t('settings.security.currentPassword')}</Label>
              <div className="relative mt-1.5">
                <Input
                  id="dlg-currentPw"
                  type={showCurrentPw ? 'text' : 'password'}
                  placeholder={t('settings.security.currentPasswordPlaceholder')}
                  value={currentPassword}
                  onChange={e => setCurrentPassword(e.target.value)}
                  className="pr-10"
                  autoComplete="current-password"
                />
                <button
                  type="button"
                  onClick={() => setShowCurrentPw(v => !v)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                >
                  {showCurrentPw ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            <div>
              <Label htmlFor="dlg-newPw">{t('settings.security.newPassword')}</Label>
              <div className="relative mt-1.5">
                <Input
                  id="dlg-newPw"
                  type={showNewPw ? 'text' : 'password'}
                  placeholder={t('settings.security.newPasswordPlaceholder')}
                  value={newPassword}
                  onChange={e => setNewPassword(e.target.value)}
                  className="pr-10"
                  autoComplete="new-password"
                />
                <button
                  type="button"
                  onClick={() => setShowNewPw(v => !v)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                >
                  {showNewPw ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
              {newPassword.length > 0 && newPassword.length < 8 && (
                <p className="text-xs text-destructive mt-1">{t('auth.signup.passwordMin')}</p>
              )}
            </div>

            <div>
              <Label htmlFor="dlg-confirmPw">{t('settings.security.confirmPassword')}</Label>
              <Input
                id="dlg-confirmPw"
                type="password"
                placeholder={t('settings.security.confirmPasswordPlaceholder')}
                value={confirmPassword}
                onChange={e => setConfirmPassword(e.target.value)}
                className="mt-1.5"
                autoComplete="new-password"
              />
              {confirmPassword.length > 0 && newPassword !== confirmPassword && (
                <p className="text-xs text-destructive mt-1">{t('settings.security.errorMismatch')}</p>
              )}
            </div>

            <div className="flex gap-3 pt-2">
              <Button
                variant="outline"
                className="flex-1"
                onClick={() => setShowPasswordDialog(false)}
              >
                {t('common.cancel')}
              </Button>
              <Button
                variant="accent"
                className="flex-1"
                onClick={async () => {
                  const ok = await handlePasswordChange();
                  if (ok) setShowPasswordDialog(false);
                }}
                disabled={
                  savingPassword ||
                  !currentPassword ||
                  !newPassword ||
                  !confirmPassword ||
                  newPassword !== confirmPassword ||
                  newPassword.length < 8
                }
              >
                {savingPassword ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin mr-2" />
                    {t('settings.security.savingPassword')}
                  </>
                ) : (
                  t('settings.security.savePassword')
                )}
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </AppLayout>
  );
};

export default Settings;