import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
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
  X,
  Check,
  Loader2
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
} from "@/components/ui/dialog";
import AppLayout from "@/components/app/AppLayout";
import OfferPDF from "@/components/pdf/OfferPDF";
import { useToast } from "@/hooks/use-toast";

interface OfferItem {
  id: string;
  description: string;
  quantity: number;
  unit: string;
  unitPrice: number;
}

interface CompanyProfile {
  companyName: string;
  cui?: string;
  registrationNumber?: string;
  address?: string;
  bankAccount?: string;
  bankName?: string;
  currency: string;
  vatRate: string;
  logo?: string | null;
}

const units = [
  { value: "buc", label: "buc" },
  { value: "ore", label: "ore" },
  { value: "zile", label: "zile" },
  { value: "luni", label: "luni" },
  { value: "proiect", label: "proiect" },
];

const CreateOffer = () => {
  const { toast } = useToast();
  
  const [offerTitle, setOfferTitle] = useState("");
  const [validUntil, setValidUntil] = useState("");
  const [currency, setCurrency] = useState("EUR");
  
  const [clientName, setClientName] = useState("");
  const [clientCompany, setClientCompany] = useState("");
  const [clientEmail, setClientEmail] = useState("");
  const [clientAddress, setClientAddress] = useState("");

  const [items, setItems] = useState<OfferItem[]>([
    { id: "1", description: "", quantity: 1, unit: "buc", unitPrice: 0 },
  ]);

  const [discountType, setDiscountType] = useState<"percent" | "fixed">("percent");
  const [discountValue, setDiscountValue] = useState(0);
  const [vatRate, setVatRate] = useState(19);
  const [notes, setNotes] = useState("");

  const [companyProfile, setCompanyProfile] = useState<CompanyProfile>({
    companyName: "Firma Mea",
    currency: "EUR",
    vatRate: "19",
  });

  const [isGenerating, setIsGenerating] = useState(false);
  const [showShareDialog, setShowShareDialog] = useState(false);
  const [pdfBlob, setPdfBlob] = useState<Blob | null>(null);
  const [pdfUrl, setPdfUrl] = useState<string | null>(null);

  // Load company profile from localStorage
  useEffect(() => {
    const savedProfile = localStorage.getItem("company_profile");
    if (savedProfile) {
      const profile = JSON.parse(savedProfile);
      setCompanyProfile(profile);
      setCurrency(profile.currency || "EUR");
      setVatRate(parseInt(profile.vatRate) || 19);
    }
  }, []);

  const generateOfferNumber = () => {
    const date = new Date();
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const random = String(Math.floor(Math.random() * 1000)).padStart(3, "0");
    return `OFF-${year}${month}-${random}`;
  };

  const addItem = () => {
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

  const generatePDF = async () => {
    setIsGenerating(true);
    
    try {
      const offerNumber = generateOfferNumber();
      
      const pdfDocument = (
        <OfferPDF
          offerTitle={offerTitle}
          offerNumber={offerNumber}
          validUntil={validUntil ? new Date(validUntil).toLocaleDateString('ro-RO') : ""}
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
          showWatermark={true}
        />
      );

      const blob = await pdf(pdfDocument).toBlob();
      const url = URL.createObjectURL(blob);
      
      setPdfBlob(blob);
      setPdfUrl(url);
      setShowShareDialog(true);
      
      toast({
        title: "PDF generat cu succes!",
        description: "Poți descărca sau partaja oferta.",
      });
    } catch (error) {
      console.error("Error generating PDF:", error);
      toast({
        title: "Eroare la generarea PDF",
        description: "Te rugăm să încerci din nou.",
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
      link.download = `${offerTitle || "Oferta"}-${generateOfferNumber()}.pdf`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      
      toast({
        title: "PDF descărcat!",
        description: "Verifică folderul de descărcări.",
      });
    }
  };

  const shareViaEmail = () => {
    const subject = encodeURIComponent(`Ofertă: ${offerTitle || "Ofertă de preț"}`);
    const body = encodeURIComponent(
      `Bună ziua,\n\nVă trimit atașat oferta de preț pentru ${offerTitle || "serviciile solicitate"}.\n\nCu stimă,\n${companyProfile.companyName}`
    );
    window.open(`mailto:${clientEmail}?subject=${subject}&body=${body}`);
  };

  const shareViaWhatsApp = () => {
    const text = encodeURIComponent(
      `Bună! Ți-am trimis oferta pentru ${offerTitle || "serviciile solicitate"}. Total: ${formatCurrency(calculateTotal())}`
    );
    window.open(`https://wa.me/?text=${text}`);
  };

  const saveDraft = () => {
    const draft = {
      offerTitle,
      validUntil,
      currency,
      clientName,
      clientCompany,
      clientEmail,
      clientAddress,
      items,
      discountType,
      discountValue,
      vatRate,
      notes,
      savedAt: new Date().toISOString(),
    };
    
    const drafts = JSON.parse(localStorage.getItem("offer_drafts") || "[]");
    drafts.push(draft);
    localStorage.setItem("offer_drafts", JSON.stringify(drafts));
    
    toast({
      title: "Ciornă salvată!",
      description: "Poți continua editarea mai târziu.",
    });
  };

  return (
    <AppLayout>
      <div className="p-6 lg:p-8 max-w-6xl mx-auto">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
          <div className="flex items-center gap-4">
            <Link to="/app/offers">
              <Button variant="ghost" size="icon">
                <ArrowLeft className="w-5 h-5" />
              </Button>
            </Link>
            <div>
              <h1 className="text-2xl lg:text-3xl font-bold text-foreground">Ofertă nouă</h1>
              <p className="text-muted-foreground mt-1">Completează datele pentru a crea oferta.</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <Button variant="outline" onClick={saveDraft}>
              <Save className="w-4 h-4" />
              Salvează ciornă
            </Button>
            <Button variant="accent" onClick={generatePDF} disabled={isGenerating}>
              {isGenerating ? (
                <Loader2 className="w-4 h-4 animate-spin" />
              ) : (
                <FileDown className="w-4 h-4" />
              )}
              {isGenerating ? "Se generează..." : "Generează PDF"}
            </Button>
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Offer Info */}
            <div className="bg-card rounded-xl border border-border p-6">
              <h2 className="text-lg font-semibold text-foreground mb-4 flex items-center gap-2">
                <FileDown className="w-5 h-5 text-primary" />
                Informații ofertă
              </h2>
              <div className="grid sm:grid-cols-2 gap-4">
                <div className="sm:col-span-2">
                  <Label htmlFor="title">Titlu ofertă</Label>
                  <Input
                    id="title"
                    placeholder="ex: Website redesign pentru Compania X"
                    value={offerTitle}
                    onChange={(e) => setOfferTitle(e.target.value)}
                    className="mt-1.5"
                  />
                </div>
                <div>
                  <Label htmlFor="validUntil">Valabilă până la</Label>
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
                  <Label htmlFor="currency">Monedă</Label>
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
                Date client
              </h2>
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="clientName">Nume client</Label>
                  <Input
                    id="clientName"
                    placeholder="ex: Ion Popescu"
                    value={clientName}
                    onChange={(e) => setClientName(e.target.value)}
                    className="mt-1.5"
                  />
                </div>
                <div>
                  <Label htmlFor="clientCompany">Firmă (opțional)</Label>
                  <div className="relative mt-1.5">
                    <Building2 className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                    <Input
                      id="clientCompany"
                      placeholder="ex: TechCorp SRL"
                      value={clientCompany}
                      onChange={(e) => setClientCompany(e.target.value)}
                      className="pl-10"
                    />
                  </div>
                </div>
                <div>
                  <Label htmlFor="clientEmail">Email</Label>
                  <Input
                    id="clientEmail"
                    type="email"
                    placeholder="ex: client@firma.ro"
                    value={clientEmail}
                    onChange={(e) => setClientEmail(e.target.value)}
                    className="mt-1.5"
                  />
                </div>
                <div>
                  <Label htmlFor="clientAddress">Adresă (opțional)</Label>
                  <Input
                    id="clientAddress"
                    placeholder="ex: Str. Exemplu nr. 10, București"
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
                <h2 className="text-lg font-semibold text-foreground">Produse / Servicii</h2>
                <Button variant="outline" size="sm" onClick={addItem}>
                  <Plus className="w-4 h-4" />
                  Adaugă linie
                </Button>
              </div>
              
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-border">
                      <th className="text-left text-sm font-medium text-muted-foreground pb-3 pr-4">Descriere</th>
                      <th className="text-left text-sm font-medium text-muted-foreground pb-3 pr-4 w-24">Cantitate</th>
                      <th className="text-left text-sm font-medium text-muted-foreground pb-3 pr-4 w-28">Unitate</th>
                      <th className="text-left text-sm font-medium text-muted-foreground pb-3 pr-4 w-32">Preț unitar</th>
                      <th className="text-right text-sm font-medium text-muted-foreground pb-3 w-32">Subtotal</th>
                      <th className="w-10"></th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border">
                    {items.map((item) => (
                      <tr key={item.id}>
                        <td className="py-3 pr-4">
                          <Textarea
                            placeholder="Descriere produs/serviciu..."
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
                              {units.map((unit) => (
                                <SelectItem key={unit.value} value={unit.value}>
                                  {unit.label}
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
              <h2 className="text-lg font-semibold text-foreground mb-4">Note și termeni</h2>
              <Textarea
                placeholder="Adaugă note, termeni de plată, condiții de livrare..."
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                className="min-h-[120px]"
              />
            </div>
          </div>

          {/* Sidebar - Summary */}
          <div className="lg:col-span-1">
            <div className="bg-card rounded-xl border border-border p-6 sticky top-6">
              <h2 className="text-lg font-semibold text-foreground mb-6">Sumar</h2>
              
              <div className="space-y-4 mb-6">
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Subtotal</span>
                  <span className="font-medium text-foreground">{formatCurrency(calculateSubtotal())}</span>
                </div>
                
                {/* Discount */}
                <div className="pb-4 border-b border-border">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm text-muted-foreground">Discount</span>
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
                    <span className="text-sm text-muted-foreground">TVA ({vatRate}%)</span>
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
                  <span className="text-lg font-semibold text-foreground">Total</span>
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
                  {isGenerating ? (
                    <Loader2 className="w-5 h-5 animate-spin" />
                  ) : (
                    <FileDown className="w-5 h-5" />
                  )}
                  {isGenerating ? "Se generează..." : "Generează PDF"}
                </Button>
                <Button variant="outline" size="lg" className="w-full" onClick={saveDraft}>
                  <Save className="w-5 h-5" />
                  Salvează ciornă
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Share Dialog */}
      <Dialog open={showShareDialog} onOpenChange={setShowShareDialog}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <Check className="w-5 h-5 text-success" />
              PDF generat cu succes!
            </DialogTitle>
          </DialogHeader>
          
          <div className="space-y-4 py-4">
            <p className="text-sm text-muted-foreground">
              Oferta ta este gata. Alege cum dorești să o partajezi:
            </p>
            
            <div className="grid gap-3">
              <Button 
                variant="default" 
                className="w-full justify-start gap-3"
                onClick={downloadPDF}
              >
                <Download className="w-5 h-5" />
                Descarcă PDF
              </Button>
              
              <Button 
                variant="outline" 
                className="w-full justify-start gap-3"
                onClick={shareViaEmail}
              >
                <Mail className="w-5 h-5" />
                Trimite pe email
              </Button>
              
              <Button 
                variant="outline" 
                className="w-full justify-start gap-3"
                onClick={shareViaWhatsApp}
              >
                <Share2 className="w-5 h-5" />
                Partajează pe WhatsApp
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
    </AppLayout>
  );
};

export default CreateOffer;
