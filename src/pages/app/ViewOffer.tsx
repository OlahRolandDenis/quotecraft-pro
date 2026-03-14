// src/pages/app/ViewOffer.tsx
import { useState, useEffect } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import {
  ArrowLeft,
  Edit,
  Download,
  Mail,
  Copy,
  Trash2,
  FileText,
  Calendar,
  User,
  Building2,
  Coins,
  CheckCircle2,
  AlertCircle,
  Clock,
  XCircle,
  Loader2,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { pdf } from "@react-pdf/renderer";
import AppLayout from "@/components/app/AppLayout";
import OfferPDF from "@/components/pdf/OfferPDF";
import { useToast } from "@/hooks/use-toast";
import { useAuth } from "@/contexts/AuthContext";
import { getOffer, deleteOffer, updateOffer } from "@/services/firestore";
import type { Offer } from "@/services/firestore";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";

const ViewOffer = () => {
  const { t } = useTranslation();
  const { id } = useParams<{ id: string }>();
  const { toast } = useToast();
  const { user } = useAuth();
  const navigate = useNavigate();

  const [offer, setOffer] = useState<Offer | null>(null);
  const [loading, setLoading] = useState(true);
  const [isGenerating, setIsGenerating] = useState(false);
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [statusDialogOpen, setStatusDialogOpen] = useState(false);
  const [newStatus, setNewStatus] = useState<Offer["status"]>("draft");

  const statusConfig = {
    draft: { label: t("dashboard.status.draft"), icon: Clock, className: "bg-muted text-muted-foreground" },
    sent: { label: t("dashboard.status.sent"), icon: AlertCircle, className: "bg-primary/10 text-primary" },
    accepted: { label: t("dashboard.status.accepted"), icon: CheckCircle2, className: "bg-success/10 text-success" },
    rejected: { label: t("dashboard.status.rejected"), icon: XCircle, className: "bg-destructive/10 text-destructive" },
  };

  useEffect(() => {
    loadOffer();
  }, [id, user]);

  const loadOffer = async () => {
    if (!id || !user) return;
    try {
      setLoading(true);
      const data = await getOffer(id);
      if (data && data.userId === user.uid) {
        setOffer(data);
      } else {
        toast({ title: t("common.error"), description: t("createOffer.errorLoad"), variant: "destructive" });
        navigate("/app/offers");
      }
    } catch (error) {
      console.error("Error loading offer:", error);
      toast({ title: t("common.error"), description: t("createOffer.errorLoad"), variant: "destructive" });
    } finally {
      setLoading(false);
    }
  };

  const formatCurrency = (amount: number, currency: string) =>
    new Intl.NumberFormat("ro-RO", { style: "currency", currency, minimumFractionDigits: 2 }).format(amount);

  const formatDate = (dateString: string) =>
    new Date(dateString).toLocaleDateString("ro-RO", { year: "numeric", month: "long", day: "numeric" });

  const downloadPDF = async () => {
    if (!offer) return;
    setIsGenerating(true);
    try {
      const pdfDocument = (
        <OfferPDF
          offerTitle={offer.offerTitle}
          offerNumber={offer.offerNumber}
          validUntil={offer.validUntil ? formatDate(offer.validUntil) : ""}
          currency={offer.currency}
          clientName={offer.clientName}
          clientCompany={offer.clientCompany}
          clientEmail={offer.clientEmail}
          clientAddress={offer.clientAddress}
          items={offer.items}
          subtotal={offer.subtotal}
          discount={offer.discount}
          discountType={offer.discountType}
          discountValue={offer.discountValue}
          vat={offer.vat}
          vatRate={offer.vatRate}
          total={offer.total}
          notes={offer.notes}
          companyProfile={null}
        />
      );
      const blob = await pdf(pdfDocument).toBlob();
      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = `${offer.offerTitle || "Offer"}.pdf`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
      toast({ title: t("view.pdfDownloaded"), description: t("view.checkDownloads") });
    } catch (error) {
      console.error("Error generating PDF:", error);
      toast({ title: t("common.error"), description: t("view.pdfError"), variant: "destructive" });
    } finally {
      setIsGenerating(false);
    }
  };

  const handleDelete = async () => {
    if (!id) return;
    try {
      await deleteOffer(id);
      toast({ title: t("offers.deleteSuccess"), description: t("offers.deleteSuccessDesc") });
      navigate("/app/offers");
    } catch (error) {
      console.error("Error deleting offer:", error);
      toast({ title: t("common.error"), description: t("offers.deleteErrorDesc"), variant: "destructive" });
    }
  };

  const handleDuplicate = async () => {
    if (!offer || !user) return;
    navigate("/app/offers/new", {
      state: {
        duplicateData: {
          ...offer,
          offerTitle: `${offer.offerTitle} (Copy)`,
          offerNumber: `OFF-${new Date().getFullYear()}${String(new Date().getMonth() + 1).padStart(2, "0")}-${String(Math.floor(Math.random() * 1000)).padStart(3, "0")}`,
          status: "draft" as const,
        },
      },
    });
  };

  const handleStatusChange = async () => {
    if (!id) return;
    try {
      await updateOffer(id, { status: newStatus });
      setOffer((prev) => (prev ? { ...prev, status: newStatus } : null));
      setStatusDialogOpen(false);
      toast({
        title: t("view.statusUpdated"),
        description: `${t("view.offerIsNow")} ${statusConfig[newStatus].label.toLowerCase()}.`,
      });
    } catch (error) {
      console.error("Error updating status:", error);
      toast({ title: t("common.error"), description: t("view.statusError"), variant: "destructive" });
    }
  };

  const sendEmail = () => {
    if (!offer) return;
    const subject = encodeURIComponent(`${offer.offerTitle}`);
    const body = encodeURIComponent(t("view.emailBody", { offerTitle: offer.offerTitle }));
    window.open(`mailto:${offer.clientEmail}?subject=${subject}&body=${body}`);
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

  if (!offer) {
    return (
      <AppLayout>
        <div className="text-center py-12">
          <FileText className="w-12 h-12 text-muted-foreground/50 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-foreground mb-2">{t("view.notFound")}</h3>
          <Link to="/app/offers">
            <Button variant="accent">{t("view.backToOffers")}</Button>
          </Link>
        </div>
      </AppLayout>
    );
  }

  const status = statusConfig[offer.status];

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
              <div className="flex items-center gap-3">
                <h1 className="text-2xl lg:text-3xl font-bold text-foreground">{offer.offerTitle}</h1>
                <span className={`px-3 py-1 rounded-full text-sm font-medium flex items-center gap-1.5 ${status.className}`}>
                  <status.icon className="w-4 h-4" />
                  {status.label}
                </span>
              </div>
              <p className="text-muted-foreground mt-1">
                {t("view.offerMeta", { number: offer.offerNumber, date: formatDate(offer.createdAt) })}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm" onClick={() => setStatusDialogOpen(true)}>
              {t("view.changeStatus")}
            </Button>
            <Button variant="outline" size="sm" onClick={handleDuplicate}>
              <Copy className="w-4 h-4" />
              {t("offers.duplicate")}
            </Button>
            <Link to={`/app/offers/${id}/edit`}>
              <Button variant="outline" size="sm">
                <Edit className="w-4 h-4" />
                {t("common.edit")}
              </Button>
            </Link>
            <Button variant="accent" size="sm" onClick={downloadPDF} disabled={isGenerating}>
              {isGenerating ? <Loader2 className="w-4 h-4 animate-spin" /> : <Download className="w-4 h-4" />}
              {t("createOffer.downloadPdf")}
            </Button>
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Client Info */}
            <div className="bg-card rounded-xl border border-border p-6">
              <h2 className="text-lg font-semibold text-foreground mb-4 flex items-center gap-2">
                <User className="w-5 h-5 text-primary" />
                {t("view.clientInfo")}
              </h2>
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <p className="text-sm text-muted-foreground">{t("createOffer.clientName").replace(" *", "")}</p>
                  <p className="font-medium text-foreground">{offer.clientName}</p>
                </div>
                {offer.clientCompany && (
                  <div>
                    <p className="text-sm text-muted-foreground flex items-center gap-1">
                      <Building2 className="w-4 h-4" />
                      {t("createOffer.clientCompany")}
                    </p>
                    <p className="font-medium text-foreground">{offer.clientCompany}</p>
                  </div>
                )}
                <div>
                  <p className="text-sm text-muted-foreground">{t("createOffer.clientEmail")}</p>
                  <p className="font-medium text-foreground">{offer.clientEmail}</p>
                </div>
                {offer.clientAddress && (
                  <div>
                    <p className="text-sm text-muted-foreground">{t("createOffer.clientAddress")}</p>
                    <p className="font-medium text-foreground">{offer.clientAddress}</p>
                  </div>
                )}
              </div>
            </div>

            {/* Offer Details */}
            <div className="bg-card rounded-xl border border-border p-6">
              <h2 className="text-lg font-semibold text-foreground mb-4">{t("view.offerDetails")}</h2>
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <p className="text-sm text-muted-foreground">{t("createOffer.offerNumber")}</p>
                  <p className="font-mono font-medium text-foreground">{offer.offerNumber}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground flex items-center gap-1">
                    <Calendar className="w-4 h-4" />
                    {t("createOffer.validUntil")}
                  </p>
                  <p className="font-medium text-foreground">
                    {offer.validUntil ? formatDate(offer.validUntil) : t("view.unlimited")}
                  </p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground flex items-center gap-1">
                    <Coins className="w-4 h-4" />
                    {t("createOffer.currency")}
                  </p>
                  <p className="font-medium text-foreground">{offer.currency}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">{t("createOffer.vat")}</p>
                  <p className="font-medium text-foreground">{offer.vatRate}%</p>
                </div>
              </div>
            </div>

            {/* Items Table */}
            <div className="bg-card rounded-xl border border-border p-6">
              <h2 className="text-lg font-semibold text-foreground mb-4">{t("createOffer.itemsSection")}</h2>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-border">
                      <th className="text-left text-sm font-medium text-muted-foreground pb-3 pr-4">{t("createOffer.itemName")}</th>
                      <th className="text-left text-sm font-medium text-muted-foreground pb-3 pr-4">{t("createOffer.itemQty")}</th>
                      <th className="text-left text-sm font-medium text-muted-foreground pb-3 pr-4">{t("createOffer.itemUnit")}</th>
                      <th className="text-left text-sm font-medium text-muted-foreground pb-3 pr-4">{t("createOffer.itemPrice")}</th>
                      <th className="text-right text-sm font-medium text-muted-foreground pb-3">{t("createOffer.itemTotal")}</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border">
                    {offer.items.map((item, index) => (
                      <tr key={index}>
                        <td className="py-3 pr-4 text-foreground">{item.description}</td>
                        <td className="py-3 pr-4 text-muted-foreground">{item.quantity}</td>
                        <td className="py-3 pr-4 text-muted-foreground">{item.unit}</td>
                        <td className="py-3 pr-4 text-muted-foreground">{formatCurrency(item.unitPrice, offer.currency)}</td>
                        <td className="py-3 text-right font-semibold text-foreground">
                          {formatCurrency(item.quantity * item.unitPrice, offer.currency)}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Summary */}
            <div className="bg-card rounded-xl border border-border p-6">
              <h2 className="text-lg font-semibold text-foreground mb-4">{t("view.financialSummary")}</h2>
              <div className="space-y-3 max-w-md ml-auto">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">{t("createOffer.subtotal")}</span>
                  <span className="font-medium">{formatCurrency(offer.subtotal, offer.currency)}</span>
                </div>
                {offer.discount > 0 && (
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">
                      {t("createOffer.discount")} {offer.discountType === "percent" ? `(${offer.discountValue}%)` : ""}
                    </span>
                    <span className="text-destructive">-{formatCurrency(offer.discount, offer.currency)}</span>
                  </div>
                )}
                <div className="flex justify-between">
                  <span className="text-muted-foreground">{t("createOffer.vat")} ({offer.vatRate}%)</span>
                  <span className="font-medium">{formatCurrency(offer.vat, offer.currency)}</span>
                </div>
                <div className="flex justify-between pt-3 border-t border-border text-lg">
                  <span className="font-semibold">{t("createOffer.total")}</span>
                  <span className="font-bold text-primary">{formatCurrency(offer.total, offer.currency)}</span>
                </div>
              </div>
            </div>

            {/* Notes */}
            {offer.notes && (
              <div className="bg-card rounded-xl border border-border p-6">
                <h2 className="text-lg font-semibold text-foreground mb-4">{t("createOffer.notesSection")}</h2>
                <p className="text-foreground whitespace-pre-line">{offer.notes}</p>
              </div>
            )}
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1">
            <div className="bg-card rounded-xl border border-border p-6 sticky top-6">
              <h2 className="text-lg font-semibold text-foreground mb-6">{t("view.actions")}</h2>
              <div className="space-y-3">
                <Button variant="default" className="w-full justify-start gap-3" onClick={downloadPDF} disabled={isGenerating}>
                  {isGenerating ? <Loader2 className="w-5 h-5 animate-spin" /> : <Download className="w-5 h-5" />}
                  {isGenerating ? t("createOffer.downloadingPdf") : t("createOffer.downloadPdf")}
                </Button>
                <Button variant="outline" className="w-full justify-start gap-3" onClick={sendEmail}>
                  <Mail className="w-5 h-5" />
                  {t("view.sendEmail")}
                </Button>
                <Button variant="outline" className="w-full justify-start gap-3" onClick={() => setStatusDialogOpen(true)}>
                  {t("view.changeStatus")}
                </Button>
                <Button variant="outline" className="w-full justify-start gap-3" onClick={handleDuplicate}>
                  <Copy className="w-5 h-5" />
                  {t("view.duplicateOffer")}
                </Button>
                <Link to={`/app/offers/${id}/edit`} className="w-full">
                  <Button variant="outline" className="w-full justify-start gap-3">
                    <Edit className="w-5 h-5" />
                    {t("view.editOffer")}
                  </Button>
                </Link>
                <Button
                  variant="outline"
                  className="w-full justify-start gap-3 text-destructive hover:text-destructive"
                  onClick={() => setDeleteDialogOpen(true)}
                >
                  <Trash2 className="w-5 h-5" />
                  {t("view.deleteOffer")}
                </Button>
              </div>

              {/* Quick Stats */}
              <div className="mt-8 pt-6 border-t border-border">
                <h3 className="text-sm font-medium text-muted-foreground mb-3">{t("view.quickInfo")}</h3>
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">{t("view.itemCount")}</span>
                    <span className="font-medium">{offer.items.length}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">{t("createOffer.offerDate")}</span>
                    <span className="font-medium">{formatDate(offer.createdAt)}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">{t("view.lastUpdated")}</span>
                    <span className="font-medium">{formatDate(offer.updatedAt)}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Delete Dialog */}
      <AlertDialog open={deleteDialogOpen} onOpenChange={setDeleteDialogOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>{t("offers.deleteTitle")}</AlertDialogTitle>
            <AlertDialogDescription>{t("offers.deleteDesc")}</AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>{t("common.cancel")}</AlertDialogCancel>
            <AlertDialogAction onClick={handleDelete} className="bg-destructive text-destructive-foreground hover:bg-destructive/90">
              {t("common.delete")}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

      {/* Status Dialog */}
      <AlertDialog open={statusDialogOpen} onOpenChange={setStatusDialogOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>{t("view.changeStatusTitle")}</AlertDialogTitle>
            <AlertDialogDescription>{t("view.changeStatusDesc")}</AlertDialogDescription>
          </AlertDialogHeader>
          <div className="grid grid-cols-2 gap-2 py-4">
            {Object.entries(statusConfig).map(([key, config]) => (
              <Button
                key={key}
                variant={newStatus === key ? "default" : "outline"}
                className={`justify-start ${config.className}`}
                onClick={() => setNewStatus(key as Offer["status"])}
              >
                <config.icon className="w-4 h-4 mr-2" />
                {config.label}
              </Button>
            ))}
          </div>
          <AlertDialogFooter>
            <AlertDialogCancel>{t("common.cancel")}</AlertDialogCancel>
            <AlertDialogAction onClick={handleStatusChange}>{t("common.save")}</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </AppLayout>
  );
};

export default ViewOffer;