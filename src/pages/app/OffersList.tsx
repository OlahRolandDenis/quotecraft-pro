// src/pages/app/OffersList.tsx
import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import {
  Plus,
  Search,
  Filter,
  FileText,
  MoreVertical,
  Eye,
  Edit,
  Copy,
  Download,
  Mail,
  Trash2,
  Clock,
  CheckCircle2,
  AlertCircle,
  XCircle,
  Loader2,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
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
import AppLayout from "@/components/app/AppLayout";
import { useAuth } from "@/contexts/AuthContext";
import { getUserOffers, deleteOffer, getUserPlan } from "@/services/firestore";
import type { Offer } from "@/services/firestore";
import { useToast } from "@/hooks/use-toast";
import UpgradePrompt from "@/components/app/UpgradePrompt";

const OffersList = () => {
  const { t } = useTranslation();
  const { user } = useAuth();
  const { toast } = useToast();
  const navigate = useNavigate();

  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [offers, setOffers] = useState<Offer[]>([]);
  const [loading, setLoading] = useState(true);
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [offerToDelete, setOfferToDelete] = useState<string | null>(null);
  const [userPlan, setUserPlan] = useState<any>(null);

  // statusConfig inside component so translations are reactive
  const statusConfig = {
    draft: { label: t("dashboard.status.draft"), icon: Clock, className: "bg-muted text-muted-foreground" },
    sent: { label: t("dashboard.status.sent"), icon: AlertCircle, className: "bg-primary/10 text-primary" },
    accepted: { label: t("dashboard.status.accepted"), icon: CheckCircle2, className: "bg-success/10 text-success" },
    rejected: { label: t("dashboard.status.rejected"), icon: XCircle, className: "bg-destructive/10 text-destructive" },
  };

  useEffect(() => {
    loadData();
  }, [user]);

  const loadData = async () => {
    if (!user) return;
    try {
      setLoading(true);
      const data = await getUserOffers(user.uid);
      setOffers(data);
      const plan = await getUserPlan(user.uid);
      setUserPlan(plan);
    } catch (error) {
      console.error("Error loading offers:", error);
      toast({
        title: t("common.error"),
        description: t("offers.loadError"),
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteOffer = async () => {
    if (!offerToDelete) return;
    try {
      await deleteOffer(offerToDelete);
      setOffers(offers.filter((o) => o.id !== offerToDelete));
      toast({
        title: t("offers.deleteSuccess"),
        description: t("offers.deleteSuccessDesc"),
      });
    } catch (error) {
      console.error("Error deleting offer:", error);
      toast({
        title: t("common.error"),
        description: t("offers.deleteErrorDesc"),
        variant: "destructive",
      });
    } finally {
      setDeleteDialogOpen(false);
      setOfferToDelete(null);
    }
  };

  const handleDuplicateOffer = async (offer: Offer) => {
    if (!user) return;
    try {
      if (userPlan && !userPlan.features.duplicateOffers) {
        toast({
          title: t("offers.duplicate"),
          description: t("upgrade.freeDescFeature", { feature: t("offers.duplicate") }),
          variant: "destructive",
          action: (
            <Link to="/pricing">
              <Button variant="outline" size="sm">{t("upgrade.seePlans")}</Button>
            </Link>
          ),
        });
        return;
      }
      navigate("/app/offers/new", {
        state: {
          duplicateData: {
            ...offer,
            id: undefined,
            offerTitle: `${offer.offerTitle} (${t("common.copy") ?? "Copy"})`,
            offerNumber: generateOfferNumber(),
            status: "draft" as const,
          },
        },
      });
    } catch (error) {
      console.error("Error duplicating offer:", error);
      toast({
        title: t("common.error"),
        description: t("offers.duplicateError"),
        variant: "destructive",
      });
    }
  };

  const generateOfferNumber = () => {
    const date = new Date();
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const random = String(Math.floor(Math.random() * 1000)).padStart(3, "0");
    return `OFF-${year}${month}-${random}`;
  };

  const filteredOffers = offers.filter((offer) => {
    const matchesSearch =
      offer.offerTitle.toLowerCase().includes(searchQuery.toLowerCase()) ||
      offer.clientName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      offer.offerNumber.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = statusFilter === "all" || offer.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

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
      <div className="p-6 lg:p-8">
        {/* Upgrade Prompt */}
        {userPlan && userPlan.plan === "free" && (
          <UpgradePrompt
            currentPlan={userPlan.plan}
            offersUsed={userPlan.offersUsed}
            offersLimit={userPlan.offersLimit}
          />
        )}

        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
          <div>
            <h1 className="text-2xl lg:text-3xl font-bold text-foreground">{t("offers.title")}</h1>
            <p className="text-muted-foreground mt-1">{t("offers.subtitle")}</p>
            {userPlan && userPlan.plan === "free" && (
              <p className="text-sm text-muted-foreground mt-1">
                {t("upgrade.freeDescLimit", { used: userPlan.offersUsed, limit: userPlan.offersLimit })}
              </p>
            )}
          </div>
          <Link to="/app/offers/new">
            <Button variant="accent" size="lg">
              <Plus className="w-5 h-5" />
              {t("offers.newOffer")}
            </Button>
          </Link>
        </div>

        {/* Filters */}
        <div className="flex flex-col sm:flex-row gap-4 mb-6">
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input
              placeholder={t("offers.searchPlaceholder")}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10"
            />
          </div>
          <div className="flex items-center gap-2">
            <Filter className="w-4 h-4 text-muted-foreground" />
            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger className="w-[160px]">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">{t("offers.allStatuses")}</SelectItem>
                <SelectItem value="draft">{t("dashboard.status.draft")}</SelectItem>
                <SelectItem value="sent">{t("dashboard.status.sent")}</SelectItem>
                <SelectItem value="accepted">{t("dashboard.status.accepted")}</SelectItem>
                <SelectItem value="rejected">{t("dashboard.status.rejected")}</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        {/* Table */}
        <div className="bg-card rounded-xl border border-border overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-border bg-secondary/30">
                  <th className="text-left text-sm font-medium text-muted-foreground px-6 py-4">{t("createOffer.offerNumber")}</th>
                  <th className="text-left text-sm font-medium text-muted-foreground px-6 py-4">{t("createOffer.offerTitle").replace(" *", "")}</th>
                  <th className="text-left text-sm font-medium text-muted-foreground px-6 py-4">{t("createOffer.clientName").replace(" *", "")}</th>
                  <th className="text-left text-sm font-medium text-muted-foreground px-6 py-4">{t("clients.totalValue")}</th>
                  <th className="text-left text-sm font-medium text-muted-foreground px-6 py-4">Status</th>
                  <th className="text-left text-sm font-medium text-muted-foreground px-6 py-4">{t("createOffer.offerDate")}</th>
                  <th className="text-right text-sm font-medium text-muted-foreground px-6 py-4">{t("view.actions")}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {filteredOffers.map((offer) => {
                  const status = statusConfig[offer.status];
                  return (
                    <tr key={offer.id} className="hover:bg-secondary/30 transition-colors">
                      <td className="px-6 py-4">
                        <span className="font-mono text-sm text-muted-foreground">{offer.offerNumber}</span>
                      </td>
                      <td className="px-6 py-4">
                        <Link
                          to={`/app/offers/${offer.id}`}
                          className="font-medium text-foreground hover:text-primary transition-colors"
                        >
                          {offer.offerTitle}
                        </Link>
                      </td>
                      <td className="px-6 py-4 text-muted-foreground">{offer.clientName}</td>
                      <td className="px-6 py-4 font-semibold text-foreground">
                        {new Intl.NumberFormat("ro-RO", {
                          style: "currency",
                          currency: offer.currency,
                          minimumFractionDigits: 0,
                        }).format(offer.total)}
                      </td>
                      <td className="px-6 py-4">
                        <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium ${status.className}`}>
                          <status.icon className="w-3 h-3" />
                          {status.label}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-sm text-muted-foreground">
                        {new Date(offer.createdAt).toLocaleDateString("ro-RO")}
                      </td>
                      <td className="px-6 py-4 text-right">
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button variant="ghost" size="icon" className="w-8 h-8">
                              <MoreVertical className="w-4 h-4" />
                            </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end">
                            <DropdownMenuItem asChild>
                              <Link to={`/app/offers/${offer.id}`}>
                                <Eye className="w-4 h-4 mr-2" />
                                {t("common.view")}
                              </Link>
                            </DropdownMenuItem>
                            <DropdownMenuItem asChild>
                              <Link to={`/app/offers/${offer.id}/edit`}>
                                <Edit className="w-4 h-4 mr-2" />
                                {t("common.edit")}
                              </Link>
                            </DropdownMenuItem>
                            <DropdownMenuItem onClick={() => handleDuplicateOffer(offer)}>
                              <Copy className="w-4 h-4 mr-2" />
                              {t("offers.duplicate")}
                            </DropdownMenuItem>
                            <DropdownMenuSeparator />
                            <DropdownMenuItem asChild>
                              <Link to={`/app/offers/${offer.id}`}>
                                <Download className="w-4 h-4 mr-2" />
                                {t("createOffer.downloadPdf")}
                              </Link>
                            </DropdownMenuItem>
                            <DropdownMenuItem asChild>
                              <a href={`mailto:${offer.clientEmail}?subject=${offer.offerTitle}`}>
                                <Mail className="w-4 h-4 mr-2" />
                                {t("view.sendEmail")}
                              </a>
                            </DropdownMenuItem>
                            <DropdownMenuSeparator />
                            <DropdownMenuItem
                              className="text-destructive"
                              onClick={() => {
                                setOfferToDelete(offer.id);
                                setDeleteDialogOpen(true);
                              }}
                            >
                              <Trash2 className="w-4 h-4 mr-2" />
                              {t("common.delete")}
                            </DropdownMenuItem>
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          {filteredOffers.length === 0 && (
            <div className="text-center py-12">
              <FileText className="w-12 h-12 text-muted-foreground/50 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-foreground mb-2">
                {searchQuery || statusFilter !== "all" ? t("offers.noResultsTitle") : t("offers.noOffersTitle")}
              </h3>
              <p className="text-muted-foreground mb-4">
                {searchQuery || statusFilter !== "all" ? t("offers.noResultsDesc") : t("offers.noOffersDesc")}
              </p>
              {!searchQuery && statusFilter === "all" && (
                <Link to="/app/offers/new">
                  <Button variant="accent">
                    <Plus className="w-4 h-4" />
                    {t("offers.createFirst")}
                  </Button>
                </Link>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Delete Confirmation Dialog */}
      <AlertDialog open={deleteDialogOpen} onOpenChange={setDeleteDialogOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>{t("offers.deleteTitle")}</AlertDialogTitle>
            <AlertDialogDescription>{t("offers.deleteDesc")}</AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>{t("common.cancel")}</AlertDialogCancel>
            <AlertDialogAction
              onClick={handleDeleteOffer}
              className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
            >
              {t("common.delete")}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </AppLayout>
  );
};

export default OffersList;