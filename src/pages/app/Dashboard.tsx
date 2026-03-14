// src/pages/app/Dashboard.tsx (adaug la început, după header)
import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import {
  Plus,
  FileText,
  TrendingUp,
  Users,
  ArrowRight,
  Clock,
  CheckCircle2,
  AlertCircle,
  Loader2,
  AlertTriangle,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import AppLayout from "@/components/app/AppLayout";
import { useAuth } from "../../contexts/AuthContext";
import { getDashboardStats, getUserProfile } from "@/services/firestore";
import type { Offer } from "@/services/firestore";

const Dashboard = () => {
  const { t } = useTranslation();
  const { user } = useAuth();
  const [loading, setLoading] = useState(true);
  const [hasCompletedOnboarding, setHasCompletedOnboarding] = useState(true); // Default true ca să nu arate banner aiurea
  const [stats, setStats] = useState({
    offersThisMonth: 0,
    totalValue: 0,
    activeClients: 0,
  });
  const [recentOffers, setRecentOffers] = useState<Offer[]>([]);

  const statusConfig = {
    draft: { label: t("dashboard.status.draft"), icon: Clock, className: "bg-muted text-muted-foreground" },
    sent: { label: t("dashboard.status.sent"), icon: AlertCircle, className: "bg-primary/10 text-primary" },
    accepted: { label: t("dashboard.status.accepted"), icon: CheckCircle2, className: "bg-success/10 text-success" },
    rejected: { label: t("dashboard.status.rejected"), icon: AlertCircle, className: "bg-destructive/10 text-destructive" },
  };

  useEffect(() => {
    loadDashboardData();
  }, [user]);

  const loadDashboardData = async () => {
    if (!user) return;
    try {
      setLoading(true);
      
      // Verificăm dacă utilizatorul a completat onboarding-ul
      const userProfile = await getUserProfile(user.uid);
      setHasCompletedOnboarding(userProfile?.hasCompletedOnboarding || false);
      
      const data = await getDashboardStats(user.uid);
      setStats({
        offersThisMonth: data.offersThisMonth,
        totalValue: data.totalValue,
        activeClients: data.activeClients,
      });
      setRecentOffers(data.recentOffers);
    } catch (error) {
      console.error("Error loading dashboard:", error);
    } finally {
      setLoading(false);
    }
  };

  const formatCurrency = (amount: number, currency: string = "EUR") => {
    return new Intl.NumberFormat("ro-RO", {
      style: "currency",
      currency,
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(amount);
  };

  const getTimeAgo = (dateString: string) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffDays = Math.floor((now.getTime() - date.getTime()) / 86400000);
    if (diffDays < 1) return "Azi";
    if (diffDays < 7) return `${diffDays}z`;
    return date.toLocaleDateString();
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

  const statsData = [
    {
      name: t("dashboard.offersThisMonth"),
      value: stats.offersThisMonth.toString(),
      change: t("dashboard.changeVsLastMonth", { n: 3 }),
      icon: FileText,
      color: "text-primary",
    },
    {
      name: t("dashboard.totalValue"),
      value: formatCurrency(stats.totalValue),
      change: t("dashboard.changePercentage", { n: 15 }),
      icon: TrendingUp,
      color: "text-success",
    },
  ];

  return (
    <AppLayout>
      <div className="p-6 lg:p-8">
        {/* BANNER ONBOARDING INCOMPLET */}
       {!hasCompletedOnboarding && (
  <div className="mb-6 bg-warning/10 border border-warning/30 rounded-xl p-4 flex items-start gap-3">
    <div className="w-10 h-10 rounded-full bg-warning/20 flex items-center justify-center flex-shrink-0">
      <AlertTriangle className="w-5 h-5 text-warning" />
    </div>
    <div className="flex-1">
      <h3 className="font-semibold text-foreground mb-1">
        {t("dashboard.onboardingIncomplete.title")}
      </h3>
      <p className="text-sm text-muted-foreground mb-3">
        {t("dashboard.onboardingIncomplete.desc")}
      </p>
      <Link to="/onboarding">
        <Button variant="accent" size="sm">
          {t("dashboard.onboardingIncomplete.cta")}
        </Button>
      </Link>
    </div>
  </div>
)}

        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
          <div>
            <h1 className="text-2xl lg:text-3xl font-bold text-foreground">{t("dashboard.title")}</h1>
            <p className="text-muted-foreground mt-1">{t("dashboard.subtitle")}</p>
          </div>
          <Link to="/app/offers/new">
            <Button variant="accent" size="lg" className="group">
              <Plus className="w-5 h-5" />
              {t("dashboard.createOffer")}
              <ArrowRight className="w-4 h-4 opacity-0 -ml-2 group-hover:opacity-100 group-hover:ml-0 transition-all" />
            </Button>
          </Link>
        </div>

        {/* Stats */}
        <div className="grid md:grid-cols-2 gap-6 mb-8">
          {statsData.map((stat) => (
            <div key={stat.name} className="stats-card">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-sm text-muted-foreground mb-1">{stat.name}</p>
                  <p className="text-3xl font-bold text-foreground">{stat.value}</p>
                  <p className="text-sm text-muted-foreground mt-2">{stat.change}</p>
                </div>
                <div className={`w-12 h-12 rounded-xl bg-secondary flex items-center justify-center ${stat.color}`}>
                  <stat.icon className="w-6 h-6" />
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Recent Offers */}
        <div className="bg-card rounded-xl border border-border overflow-hidden">
          <div className="flex items-center justify-between p-6 border-b border-border">
            <h2 className="text-lg font-semibold text-foreground">{t("dashboard.recentOffers")}</h2>
            <Link
              to="/app/offers"
              className="text-primary hover:text-primary/80 text-sm font-medium flex items-center gap-1"
            >
              {t("common.seeAll")}
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          {recentOffers.length === 0 ? (
            <div className="text-center py-12">
              <FileText className="w-12 h-12 text-muted-foreground/50 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-foreground mb-2">{t("dashboard.noOffersTitle")}</h3>
              <p className="text-muted-foreground mb-4">{t("dashboard.noOffersDesc")}</p>
              <Link to="/app/offers/new">
                <Button variant="accent">
                  <Plus className="w-4 h-4" />
                  {t("dashboard.createFirstOffer")}
                </Button>
              </Link>
            </div>
          ) : (
            <div className="divide-y divide-border">
              {recentOffers.map((offer) => {
                const status = statusConfig[offer.status];
                return (
                  <Link
                    key={offer.id}
                    to={`/app/offers/${offer.id}`}
                    className="flex items-center justify-between p-4 hover:bg-secondary/50 transition-colors"
                  >
                    <div className="flex items-center gap-4 min-w-0">
                      <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                        <FileText className="w-5 h-5 text-primary" />
                      </div>
                      <div className="min-w-0">
                        <p className="font-medium text-foreground truncate">{offer.offerTitle}</p>
                        <p className="text-sm text-muted-foreground">{offer.clientName}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-4 ml-4">
                      <span className={`px-3 py-1 rounded-full text-xs font-medium flex items-center gap-1.5 ${status.className}`}>
                        <status.icon className="w-3 h-3" />
                        {status.label}
                      </span>
                      <div className="text-right hidden sm:block">
                        <p className="font-semibold text-foreground">
                          {formatCurrency(offer.total, offer.currency)}
                        </p>
                        <p className="text-xs text-muted-foreground">{getTimeAgo(offer.createdAt)}</p>
                      </div>
                    </div>
                  </Link>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </AppLayout>
  );
};

export default Dashboard;