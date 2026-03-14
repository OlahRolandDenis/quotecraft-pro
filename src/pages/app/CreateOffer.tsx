// src/pages/app/CreateOffer.tsx - VERSIUNE COMPLETĂ
import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { pdf } from "@react-pdf/renderer";
import { 
  ArrowLeft, 
  Save, 
  FileDown, 
  Plus, 
  Trash2,
  User,
  Building2,
  Calendar,
  Coins,
  Share2,
  Download,
  Mail,
  Check,
  Loader2,
  Palette
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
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
import AppLayout from "@/components/app/AppLayout";
import OfferPDF from "@/components/pdf/OfferPDF";
import TemplateLibrary from "@/components/templates/TemplateLibrary";
import ColorExtractor from "@/components/templates/ColorExtractor";
import UpgradePrompt from "@/components/app/UpgradePrompt";
import { useToast } from "@/hooks/use-toast";
import { useAuth } from "@/contexts/AuthContext";
import { useTranslation } from 'react-i18next';
import { createOffer, getCompanyProfile, updateOffer, getUserPlan, incrementOffersUsed } from "@/services/firestore";
import type { OfferItem, CompanyProfile, Offer } from "@/services/firestore";

const UNIT_KEYS = [
  { value: "buc",     tKey: "createOffer.unitBuc" },
  { value: "ore",     tKey: "createOffer.unitOre" },
  { value: "zile",    tKey: "createOffer.unitZile" },
  { value: "luni",    tKey: "createOffer.unitLuni" },
  { value: "proiect", tKey: "createOffer.unitProiect" },
];

interface CreateOfferProps {
  editData?: Offer | null;
}

const CreateOffer = ({ editData }: CreateOfferProps) => {
  const { t, i18n } = useTranslation();
  const { toast } = useToast();
  const { user } = useAuth();
  const navigate = useNavigate();
  
  const [offerTitle, setOfferTitle] = useState(editData?.offerTitle || "");
  const [validUntil, setValidUntil] = useState(editData?.validUntil || "");
  const [currency, setCurrency] = useState(editData?.currency || "EUR");
  
  const [clientName, setClientName] = useState(editData?.clientName || "");
  const [clientCompany, setClientCompany] = useState(editData?.clientCompany || "");
  const [clientEmail, setClientEmail] = useState(editData?.clientEmail || "");
  const [clientAddress, setClientAddress] = useState(editData?.clientAddress || "");

  const [items, setItems] = useState<OfferItem[]>(
    editData?.items || [{ id: "1", description: "", quantity: 1, unit: "buc", unitPrice: 0 }]
  );

  const [discountType, setDiscountType] = useState<"percent" | "fixed">(editData?.discountType || "percent");
  const [discountValue, setDiscountValue] = useState(editData?.discountValue || 0);
  const [vatRate, setVatRate] = useState(editData?.vatRate || 19);
  const [notes, setNotes] = useState(editData?.notes || "");

  const [companyProfile, setCompanyProfile] = useState<CompanyProfile | null>(null);
  const [loadingProfile, setLoadingProfile] = useState(true);
  const [userPlan, setUserPlan] = useState<any>(null);

  const [isGenerating, setIsGenerating] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [showShareDialog, setShowShareDialog] = useState(false);
  const [pdfBlob, setPdfBlob] = useState<Blob | null>(null);
  const [pdfUrl, setPdfUrl] = useState<string | null>(null);
  const [savedOfferId, setSavedOfferId] = useState<string | null>(editData?.id || null);

  // TEMPLATE STATES
  const [selectedTemplate, setSelectedTemplate] = useState<any>(
    editData?.templateId ? { id: editData.templateId, ...(editData.template || {}) } : null
  );
  const [templateColors, setTemplateColors] = useState<any>(
    editData?.templateColors || null
  );
  const [showTemplateSelector, setShowTemplateSelector] = useState(false);
  const [showColorExtractor, setShowColorExtractor] = useState(false);

  useEffect(() => {
    loadData();
  }, [user, editData]);

  const loadData = async () => {
    if (!user) return;
    
    try {
      setLoadingProfile(true);
      
      const profile = await getCompanyProfile(user.uid);
      if (profile) {
        setCompanyProfile(profile);
        if (!editData) {
          setCurrency(profile.currency || "EUR");
          setVatRate(parseInt(profile.vatRate) || 19);
        }
      }
      
      const plan = await getUserPlan(user.uid);
      setUserPlan(plan);
      
    } catch (error) {
      console.error("Error loading data:", error);
    } finally {
      setLoadingProfile(false);
    }
  };

  const generateOfferNumber = () => {
    const date = new Date();
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const random = String(Math.floor(Math.random() * 1000)).padStart(3, "0");
    return `OFF-${year}${month}-${random}`;
  };

  const addItem = () => {
    if (userPlan && userPlan.plan === 'free' && items.length >= 3) {
      toast({
        title: "Free plan limit",
        description: "Free plan allows maximum 3 items. Upgrade to Pro for unlimited items.",
        variant: "destructive",
      });
      return;
    }
    
    const newItem: OfferItem = {
      id: Date.now().toString(),
      description: "",
      quantity: 1,
      unit: "buc",
      unitPrice: 0,
    };
    setItems([...items, newItem]);
  };

  const removeItem = (id: string) => {
    if (items.length > 1) {
      setItems(items.filter((item) => item.id !== id));
    }
  };

  const updateItem = (id: string, field: keyof OfferItem, value: string | number) => {
    setItems(items.map((item) => 
      item.id === id ? { ...item, [field]: value } : item
    ));
  };

  const calculateSubtotal = () => {
    return items.reduce((sum, item) => sum + (item.quantity * item.unitPrice), 0);
  };

  const calculateDiscount = () => {
    const subtotal = calculateSubtotal();
    if (discountType === "percent") {
      return subtotal * (discountValue / 100);
    }
    return discountValue;
  };

  const calculateVAT = () => {
    return (calculateSubtotal() - calculateDiscount()) * (vatRate / 100);
  };

  const calculateTotal = () => {
    return calculateSubtotal() - calculateDiscount() + calculateVAT();
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('ro-RO', {
      style: 'currency',
      currency: currency,
      minimumFractionDigits: 2,
    }).format(amount);
  };

  const saveDraft = async () => {
    if (!user) return;
    
    setIsSaving(true);
    try {
      const offerData = {
        offerNumber: editData?.offerNumber || generateOfferNumber(),
        offerTitle: offerTitle || "Ofertă nouă",
        validUntil,
        currency,
        clientName,
        clientCompany,
        clientEmail,
        clientAddress,
        items,
        subtotal: calculateSubtotal(),
        discount: calculateDiscount(),
        discountType,
        discountValue,
        vat: calculateVAT(),
        vatRate,
        total: calculateTotal(),
        notes,
        status: editData?.status || 'draft' as const,
      };
      
      let offer;
      if (editData && editData.id) {
        await updateOffer(editData.id, offerData);
        offer = { ...offerData, id: editData.id };
        toast({
          title: t('createOffer.offerUpdated'),
          description: t('createOffer.offerUpdatedDesc'),
        });
      } else {
        offer = await createOffer(user.uid, offerData);
        toast({
          title: t('createOffer.draftSaved'),
          description: t('createOffer.draftSavedDesc'),
        });
      }
      
      setSavedOfferId(offer.id);
    } catch (error) {
      console.error("Error saving draft:", error);
      toast({
        title: "Error",
        description: "Could not save draft.",
        variant: "destructive",
      });
    } finally {
      setIsSaving(false);
    }
  };

  const generatePDF = async () => {
    if (!user) return;
    
    if (userPlan) {
      if (userPlan.plan === 'free' && userPlan.offersUsed >= userPlan.offersLimit) {
        toast({
          title: "Limit reached",
          description: `You've reached the ${userPlan.offersLimit} offers/month limit. Upgrade to Pro for unlimited offers.`,
          variant: "destructive",
        });
        return;
      }
    }
    
    setIsGenerating(true);
    
    try {
      const offerNumber = editData?.offerNumber || generateOfferNumber();
      
      const offerData = {
        offerNumber,
        offerTitle: offerTitle || "Ofertă nouă",
        validUntil,
        currency,
        clientName,
        clientCompany,
        clientEmail,
        clientAddress,
        items,
        subtotal: calculateSubtotal(),
        discount: calculateDiscount(),
        discountType,
        discountValue,
        vat: calculateVAT(),
        vatRate,
        total: calculateTotal(),
        notes,
        status: 'sent' as const,
      };
      
      let offer;
      if (editData && editData.id) {
        await updateOffer(editData.id, { ...offerData, status: 'sent' });
        offer = { ...offerData, id: editData.id };
      } else {
        offer = await createOffer(user.uid, { ...offerData, status: 'sent' });
        
        if (userPlan && userPlan.plan === 'free') {
          await incrementOffersUsed(user.uid);
          const updatedPlan = await getUserPlan(user.uid);
          setUserPlan(updatedPlan);
        }
      }
      
      setSavedOfferId(offer.id);
      
      const pdfDocument = (
        <OfferPDF
          offerTitle={offerTitle}
          offerNumber={offerNumber}
          validUntil={validUntil ? new Date(validUntil).toLocaleDateString(
            i18n.language === 'ro' ? 'ro-RO' : i18n.language === 'de' ? 'de-DE' : 'en-GB'
          ) : ""}
          currency={currency}
          clientName={clientName}
          clientCompany={clientCompany}
          clientEmail={clientEmail}
          clientAddress={clientAddress}
          items={items}
          subtotal={calculateSubtotal()}
          discount={calculateDiscount()}
          discountType={discountType}
          discountValue={discountValue}
          vat={calculateVAT()}
          vatRate={vatRate}
          total={calculateTotal()}
          notes={notes}
          companyProfile={companyProfile}
          showWatermark={userPlan?.plan === 'free'}
          template={selectedTemplate}
          colors={templateColors}
          lang={i18n.language as 'ro' | 'en' | 'de'}
        />
      );

      const blob = await pdf(pdfDocument).toBlob();
      const url = URL.createObjectURL(blob);
      
      setPdfBlob(blob);
      setPdfUrl(url);
      setShowShareDialog(true);
      
      toast({
        title: t('createOffer.pdfGenerated'),
        description: t('createOffer.pdfGeneratedDesc'),
      });
    } catch (error) {
      console.error("Error generating PDF:", error);
      toast({
        title: "Error",
        description: "Could not generate PDF.",
        variant: "destructive",
      });
    } finally {
      setIsGenerating(false);
    }
  };

  const downloadPDF = () => {
    if (pdfUrl) {
      const link = document.createElement("a");
      link.href = pdfUrl;
      link.download = `${offerTitle || "Oferta"}.pdf`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      
      toast({
        title: "PDF downloaded!",
        description: "Check your downloads folder.",
      });
    }
  };

  const shareViaEmail = () => {
    const subject = encodeURIComponent(`Ofertă: ${offerTitle || "Ofertă de preț"}`);
    const body = encodeURIComponent(
      `Bună ziua,\n\nVă trimit atașat oferta de preț pentru ${offerTitle || "serviciile solicitate"}.\n\nCu stimă,\n${companyProfile?.companyName || ""}`
    );
    window.open(`mailto:${clientEmail}?subject=${subject}&body=${body}`);
  };

  const shareViaWhatsApp = () => {
    const text = encodeURIComponent(
      `Bună! Ți-am trimis oferta pentru ${offerTitle || "serviciile solicitate"}. Total: ${formatCurrency(calculateTotal())}`
    );
    window.open(`https://wa.me/?text=${text}`);
  };

  if (loadingProfile) {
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
      <div className="p-6 lg:p-8 max-w-6xl mx-auto">
        {/* Upgrade Prompt pentru Free users */}
        {userPlan && userPlan.plan === 'free' && (
          <UpgradePrompt
            currentPlan={userPlan.plan}
            offersUsed={userPlan.offersUsed}
            offersLimit={userPlan.offersLimit}
          />
        )}

        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
          <div className="flex items-center gap-4">
            <Link to="/app/offers">
              <Button variant="ghost" size="icon">
                <ArrowLeft className="w-5 h-5" />
              </Button>
            </Link>
            <div>
              <h1 className="text-2xl lg:text-3xl font-bold text-foreground">
                {editData ? t('createOffer.editTitle') : t('createOffer.title')}
              </h1>
              <p className="text-muted-foreground mt-1">
                {editData ? t('createOffer.editSubtitle') : t('createOffer.subtitle')}
              </p>
              {editData?.offerNumber && (
                <p className="text-sm text-muted-foreground mt-1">{t('createOffer.offerNumber')}: {editData.offerNumber}</p>
              )}
              {userPlan && userPlan.plan === 'free' && (
                <p className="text-sm text-muted-foreground mt-1">
                  Oferte rămase: {Math.max(0, userPlan.offersLimit - userPlan.offersUsed)} din {userPlan.offersLimit}
                </p>
              )}
            </div>
          </div>
          <div className="flex items-center gap-3">
            <Button variant="outline" onClick={saveDraft} disabled={isSaving}>
              {isSaving ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
              {editData ? t('createOffer.saveChanges') : t('createOffer.saveDraft')}
            </Button>
            <Button variant="accent" onClick={generatePDF} disabled={isGenerating}>
              {isGenerating ? <Loader2 className="w-4 h-4 animate-spin" /> : <FileDown className="w-4 h-4" />}
              {isGenerating ? t('createOffer.generating') : t('createOffer.generatePDF')}
            </Button>
          </div>
        </div>

        {/* TEMPLATE SELECTION PROMPT */}
        {!selectedTemplate && (
          <div className="mb-8 p-6 bg-gradient-to-r from-primary/5 to-primary/10 rounded-xl border border-primary/20">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-lg font-semibold text-foreground mb-1">
                  {t('createOffer.chooseTemplate')}
                </h3>
                <p className="text-muted-foreground">
                  {t('createOffer.chooseTemplateDesc')}
                </p>
              </div>
              <Button 
                variant="accent"
                onClick={() => setShowTemplateSelector(true)}
              >
                <Palette className="w-4 h-4 mr-2" />
                {t('createOffer.selectTemplate')}
              </Button>
            </div>
          </div>
        )}

        {/* SELECTED TEMPLATE DISPLAY */}
        {selectedTemplate && (
          <div className="mb-6 p-4 bg-secondary rounded-lg">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div 
                  className="w-10 h-10 rounded-lg flex items-center justify-center" 
                  style={{ backgroundColor: templateColors?.find((c: any) => c.name === 'Primary')?.value || '#6366F1' }}
                >
                  <Check className="w-5 h-5 text-white" />
                </div>
                <div>
                  <p className="font-medium text-foreground">
                    {t('createOffer.usingTemplate')}{' '}
                    <span className="text-primary">
                      {selectedTemplate.name || t(`templates.${selectedTemplate.id}.name`, selectedTemplate.id)}
                    </span>
                  </p>
                  <p className="text-sm text-muted-foreground">
                    {t('createOffer.colorsExtracted')}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <Button 
                  variant="ghost" 
                  size="sm"
                  onClick={() => setShowColorExtractor(true)}
                >
                  <Palette className="w-4 h-4 mr-2" />
                  Colors
                </Button>
                <Button 
                  variant="ghost" 
                  size="sm"
                  onClick={() => setShowTemplateSelector(true)}
                >
                  {t('createOffer.changeTemplate')}
                </Button>
              </div>
            </div>
          </div>
        )}

        {/* MAIN FORM */}
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Offer Info */}
            <div className="bg-card rounded-xl border border-border p-6">
              <h2 className="text-lg font-semibold text-foreground mb-4 flex items-center gap-2">
                <FileDown className="w-5 h-5 text-primary" />
                {t('createOffer.offerInfo')}
              </h2>
              <div className="grid sm:grid-cols-2 gap-4">
                <div className="sm:col-span-2">
                  <Label htmlFor="title">{t('createOffer.offerTitleLabel')}</Label>
                  <Input
                    id="title"
                    placeholder={t('createOffer.offerTitlePlaceholder')}
                    value={offerTitle}
                    onChange={(e) => setOfferTitle(e.target.value)}
                    className="mt-1.5"
                  />
                </div>
                <div>
                  <Label htmlFor="validUntil">{t('createOffer.validUntilLabel')}</Label>
                  <div className="relative mt-1.5">
                    <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                    <Input
                      id="validUntil"
                      type="date"
                      value={validUntil}
                      onChange={(e) => setValidUntil(e.target.value)}
                      className="pl-10"
                    />
                  </div>
                </div>
                <div>
                  <Label htmlFor="currency">{t('createOffer.currency')}</Label>
                  <div className="relative mt-1.5">
                    <Coins className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground z-10" />
                    <Select value={currency} onValueChange={setCurrency}>
                      <SelectTrigger className="pl-10">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="EUR">EUR (€)</SelectItem>
                        <SelectItem value="RON">RON (lei)</SelectItem>
                        <SelectItem value="USD">USD ($)</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              </div>
            </div>

            {/* Client Info */}
            <div className="bg-card rounded-xl border border-border p-6">
              <h2 className="text-lg font-semibold text-foreground mb-4 flex items-center gap-2">
                <User className="w-5 h-5 text-primary" />
                {t('createOffer.clientInfo')}
              </h2>
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="clientName">{t('createOffer.clientName')}</Label>
                  <Input
                    id="clientName"
                    placeholder={t('createOffer.clientNamePlaceholder')}
                    value={clientName}
                    onChange={(e) => setClientName(e.target.value)}
                    className="mt-1.5"
                  />
                </div>
                <div>
                  <Label htmlFor="clientCompany">{t('createOffer.clientCompany')}</Label>
                  <div className="relative mt-1.5">
                    <Building2 className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                    <Input
                      id="clientCompany"
                      placeholder={t('createOffer.clientCompanyPlaceholder')}
                      value={clientCompany}
                      onChange={(e) => setClientCompany(e.target.value)}
                      className="pl-10"
                    />
                  </div>
                </div>
                <div>
                  <Label htmlFor="clientEmail">{t('createOffer.clientEmail')}</Label>
                  <Input
                    id="clientEmail"
                    type="email"
                    placeholder={t('createOffer.clientEmailPlaceholder')}
                    value={clientEmail}
                    onChange={(e) => setClientEmail(e.target.value)}
                    className="mt-1.5"
                  />
                </div>
                <div>
                  <Label htmlFor="clientAddress">{t('createOffer.clientAddress')}</Label>
                  <Input
                    id="clientAddress"
                    placeholder={t('createOffer.clientAddressPlaceholder')}
                    value={clientAddress}
                    onChange={(e) => setClientAddress(e.target.value)}
                    className="mt-1.5"
                  />
                </div>
              </div>
            </div>

            {/* Items Table */}
            <div className="bg-card rounded-xl border border-border p-6">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg font-semibold text-foreground">{t('createOffer.items')}</h2>
                <Button variant="outline" size="sm" onClick={addItem}>
                  <Plus className="w-4 h-4" />
                  {t('createOffer.addLine')}
                </Button>
              </div>
              
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-border">
                      <th className="text-left text-sm font-medium text-muted-foreground pb-3 pr-4">{t('createOffer.description')}</th>
                      <th className="text-left text-sm font-medium text-muted-foreground pb-3 pr-4 w-24">{t('createOffer.quantity')}</th>
                      <th className="text-left text-sm font-medium text-muted-foreground pb-3 pr-4 w-28">{t('createOffer.unit')}</th>
                      <th className="text-left text-sm font-medium text-muted-foreground pb-3 pr-4 w-32">{t('createOffer.unitPrice')}</th>
                      <th className="text-right text-sm font-medium text-muted-foreground pb-3 w-32">{t('createOffer.subtotal')}</th>
                      <th className="w-10"></th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border">
                    {items.map((item) => (
                      <tr key={item.id}>
                        <td className="py-3 pr-4">
                          <Textarea
                            placeholder={t('createOffer.descriptionPlaceholder')}
                            value={item.description}
                            onChange={(e) => updateItem(item.id, "description", e.target.value)}
                            className="min-h-[60px] resize-none"
                          />
                        </td>
                        <td className="py-3 pr-4">
                          <Input
                            type="number"
                            min="0"
                            step="0.01"
                            value={item.quantity}
                            onChange={(e) => updateItem(item.id, "quantity", parseFloat(e.target.value) || 0)}
                          />
                        </td>
                        <td className="py-3 pr-4">
                          <Select value={item.unit} onValueChange={(value) => updateItem(item.id, "unit", value)}>
                            <SelectTrigger>
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                              {UNIT_KEYS.map((unit) => (
                                <SelectItem key={unit.value} value={unit.value}>
                                  {t(unit.tKey)}
                                </SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                        </td>
                        <td className="py-3 pr-4">
                          <Input
                            type="number"
                            min="0"
                            step="0.01"
                            value={item.unitPrice}
                            onChange={(e) => updateItem(item.id, "unitPrice", parseFloat(e.target.value) || 0)}
                          />
                        </td>
                        <td className="py-3 text-right font-semibold text-foreground">
                          {formatCurrency(item.quantity * item.unitPrice)}
                        </td>
                        <td className="py-3 pl-2">
                          <Button
                            variant="ghost"
                            size="icon"
                            className="w-8 h-8 text-muted-foreground hover:text-destructive"
                            onClick={() => removeItem(item.id)}
                            disabled={items.length === 1}
                          >
                            <Trash2 className="w-4 h-4" />
                          </Button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Notes */}
            <div className="bg-card rounded-xl border border-border p-6">
              <h2 className="text-lg font-semibold text-foreground mb-4">{t('createOffer.notes')}</h2>
              <Textarea
                placeholder={t('createOffer.notesPlaceholder')}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                className="min-h-[120px]"
              />
            </div>
          </div>

          {/* Sidebar - Summary */}
          <div className="lg:col-span-1">
            <div className="bg-card rounded-xl border border-border p-6 sticky top-6">
              <h2 className="text-lg font-semibold text-foreground mb-6">{t('createOffer.summary')}</h2>
              
              <div className="space-y-4 mb-6">
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">{t('createOffer.subtotal')}</span>
                  <span className="font-medium text-foreground">{formatCurrency(calculateSubtotal())}</span>
                </div>
                
                {/* Discount */}
                <div className="pb-4 border-b border-border">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm text-muted-foreground">{t('createOffer.discount')}</span>
                    <span className="text-sm text-destructive">-{formatCurrency(calculateDiscount())}</span>
                  </div>
                  <div className="flex gap-2">
                    <Input
                      type="number"
                      min="0"
                      value={discountValue}
                      onChange={(e) => setDiscountValue(parseFloat(e.target.value) || 0)}
                      className="flex-1"
                    />
                    <Select value={discountType} onValueChange={(v) => setDiscountType(v as "percent" | "fixed")}>
                      <SelectTrigger className="w-20">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="percent">%</SelectItem>
                        <SelectItem value="fixed">{currency}</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                
                {/* VAT */}
                <div className="pb-4 border-b border-border">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm text-muted-foreground">{t('createOffer.vat')} ({vatRate}%)</span>
                    <span className="font-medium text-foreground">{formatCurrency(calculateVAT())}</span>
                  </div>
                  <Select value={vatRate.toString()} onValueChange={(v) => setVatRate(parseInt(v))}>
                    <SelectTrigger>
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
                
                {/* Total */}
                <div className="flex justify-between items-center pt-2">
                  <span className="text-lg font-semibold text-foreground">{t('createOffer.totalAmount')}</span>
                  <span className="text-2xl font-bold text-primary">{formatCurrency(calculateTotal())}</span>
                </div>
              </div>
              
              <div className="space-y-3">
                <Button 
                  variant="accent" 
                  size="lg" 
                  className="w-full"
                  onClick={generatePDF}
                  disabled={isGenerating}
                >
                  {isGenerating ? <Loader2 className="w-5 h-5 animate-spin" /> : <FileDown className="w-5 h-5" />}
                  {isGenerating ? t('createOffer.generating') : t('createOffer.generatePDF')}
                </Button>
                <Button variant="outline" size="lg" className="w-full" onClick={saveDraft} disabled={isSaving}>
                  {isSaving ? <Loader2 className="w-5 h-5 animate-spin" /> : <Save className="w-5 h-5" />}
                  {editData ? t('createOffer.saveChanges') : t('createOffer.saveDraft')}
                </Button>
              </div>
            </div>
          </div>
        </div>

        {/* TEMPLATE SELECTOR DIALOG */}
        <Dialog open={showTemplateSelector} onOpenChange={setShowTemplateSelector}>
          <DialogContent className="max-w-4xl max-h-[80vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>{t('templates.title')}</DialogTitle>
              <DialogDescription>
                {t('templates.description')}
              </DialogDescription>
            </DialogHeader>
            
            <TemplateLibrary
              onSelectTemplate={(template) => {
                setSelectedTemplate(template);
                setShowTemplateSelector(false);
              }}
              currentOffer={{
                items,
                clientCompany,
              }}
              showAISuggestions={true}
            />
          </DialogContent>
        </Dialog>

        {/* COLOR EXTRACTOR DIALOG */}
        <Dialog open={showColorExtractor} onOpenChange={setShowColorExtractor}>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle>{t('templates.colorPalette')}</DialogTitle>
              <DialogDescription>
                {t('templates.uploadLogoDesc')}
              </DialogDescription>
            </DialogHeader>
            
            <ColorExtractor
              currentColors={templateColors}
              onColorsExtracted={(colors) => {
                setTemplateColors(colors);
              }}
            />
            
            <div className="flex justify-end gap-2 mt-4">
              <Button variant="outline" onClick={() => setShowColorExtractor(false)}>
                {t('common.cancel')}
              </Button>
              <Button onClick={() => setShowColorExtractor(false)}>
                {t('common.save')}
              </Button>
            </div>
          </DialogContent>
        </Dialog>

        {/* SHARE DIALOG */}
        <Dialog open={showShareDialog} onOpenChange={setShowShareDialog}>
          <DialogContent className="sm:max-w-md">
            <DialogHeader>
              <DialogTitle className="flex items-center gap-2">
                <Check className="w-5 h-5 text-success" />
                {t('createOffer.pdfGenerated')}
              </DialogTitle>
            </DialogHeader>
            
            <div className="space-y-4 py-4">
              <p className="text-sm text-muted-foreground">
                {t('createOffer.pdfGeneratedDesc')}
              </p>
              
              <div className="grid gap-3">
                <Button 
                  variant="default" 
                  className="w-full justify-start gap-3"
                  onClick={downloadPDF}
                >
                  <Download className="w-5 h-5" />
                  {t('common.download')}
                </Button>
                
                <Button 
                  variant="outline" 
                  className="w-full justify-start gap-3"
                  onClick={shareViaEmail}
                >
                  <Mail className="w-5 h-5" />
                  Send via email
                </Button>
                
                <Button 
                  variant="outline" 
                  className="w-full justify-start gap-3"
                  onClick={shareViaWhatsApp}
                >
                  <Share2 className="w-5 h-5" />
                  Share on WhatsApp
                </Button>

                <Button 
                  variant="outline" 
                  className="w-full justify-start gap-3"
                  onClick={() => {
                    setShowShareDialog(false);
                    navigate('/app/offers');
                  }}
                >
                  View all offers
                </Button>
              </div>
              
              {pdfUrl && (
                <div className="mt-4 p-4 bg-secondary rounded-lg">
                  <p className="text-xs text-muted-foreground mb-2">Preview PDF:</p>
                  <iframe 
                    src={pdfUrl} 
                    className="w-full h-48 rounded border border-border"
                    title="PDF Preview"
                  />
                </div>
              )}
            </div>
          </DialogContent>
        </Dialog>
      </div>
    </AppLayout>
  );
};

export default CreateOffer;