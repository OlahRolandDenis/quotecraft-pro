import { Link } from "react-router-dom";
import { 
  Plus, 
  FileText, 
  TrendingUp, 
  Users,
  ArrowRight,
  Clock,
  CheckCircle2,
  AlertCircle
} from "lucide-react";
import { Button } from "@/components/ui/button";
import AppLayout from "@/components/app/AppLayout";

// Mock data
const stats = [
  { 
    name: "Oferte luna asta", 
    value: "12", 
    change: "+3 față de luna trecută",
    icon: FileText,
    color: "text-primary"
  },
  { 
    name: "Valoare totală", 
    value: "€24,500", 
    change: "+15% față de luna trecută",
    icon: TrendingUp,
    color: "text-success"
  },
  { 
    name: "Clienți activi", 
    value: "8", 
    change: "+2 noi luna asta",
    icon: Users,
    color: "text-accent"
  },
];

const recentOffers = [
  {
    id: "1",
    title: "Website redesign pentru TechCorp",
    client: "TechCorp SRL",
    total: "€3,500",
    status: "sent",
    date: "2 ore în urmă",
  },
  {
    id: "2",
    title: "Consultanță marketing Q1",
    client: "Marketing Pro",
    total: "€1,200",
    status: "accepted",
    date: "1 zi în urmă",
  },
  {
    id: "3",
    title: "Aplicație mobilă MVP",
    client: "StartupXYZ",
    total: "€8,000",
    status: "draft",
    date: "3 zile în urmă",
  },
  {
    id: "4",
    title: "Mentenanță website - pachet anual",
    client: "Restaurant La Bella",
    total: "€600",
    status: "sent",
    date: "5 zile în urmă",
  },
  {
    id: "5",
    title: "Logo și identitate vizuală",
    client: "Florin Popescu PFA",
    total: "€450",
    status: "rejected",
    date: "1 săptămână în urmă",
  },
];

const statusConfig = {
  draft: { label: "Ciornă", icon: Clock, className: "bg-muted text-muted-foreground" },
  sent: { label: "Trimis", icon: AlertCircle, className: "bg-primary/10 text-primary" },
  accepted: { label: "Acceptat", icon: CheckCircle2, className: "bg-success/10 text-success" },
  rejected: { label: "Respins", icon: AlertCircle, className: "bg-destructive/10 text-destructive" },
};

const Dashboard = () => {
  return (
    <AppLayout>
      <div className="p-6 lg:p-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
          <div>
            <h1 className="text-2xl lg:text-3xl font-bold text-foreground">Dashboard</h1>
            <p className="text-muted-foreground mt-1">Bine ai revenit! Iată un sumar al activității tale.</p>
          </div>
          <Link to="/app/offers/new">
            <Button variant="accent" size="lg" className="group">
              <Plus className="w-5 h-5" />
              Creează ofertă
              <ArrowRight className="w-4 h-4 opacity-0 -ml-2 group-hover:opacity-100 group-hover:ml-0 transition-all" />
            </Button>
          </Link>
        </div>

        {/* Stats */}
        <div className="grid md:grid-cols-3 gap-6 mb-8">
          {stats.map((stat) => (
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
            <h2 className="text-lg font-semibold text-foreground">Oferte recente</h2>
            <Link to="/app/offers" className="text-primary hover:text-primary/80 text-sm font-medium flex items-center gap-1">
              Vezi toate
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
          
          <div className="divide-y divide-border">
            {recentOffers.map((offer) => {
              const status = statusConfig[offer.status as keyof typeof statusConfig];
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
                      <p className="font-medium text-foreground truncate">{offer.title}</p>
                      <p className="text-sm text-muted-foreground">{offer.client}</p>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-4 ml-4">
                    <span className={`px-3 py-1 rounded-full text-xs font-medium flex items-center gap-1.5 ${status.className}`}>
                      <status.icon className="w-3 h-3" />
                      {status.label}
                    </span>
                    <div className="text-right hidden sm:block">
                      <p className="font-semibold text-foreground">{offer.total}</p>
                      <p className="text-xs text-muted-foreground">{offer.date}</p>
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </div>
    </AppLayout>
  );
};

export default Dashboard;
