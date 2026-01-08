import { useState } from "react";
import { Link } from "react-router-dom";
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
  XCircle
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
import AppLayout from "@/components/app/AppLayout";

// Mock data
const offers = [
  {
    id: "OFF-2024-001",
    title: "Website redesign pentru TechCorp",
    client: "TechCorp SRL",
    total: 3500,
    currency: "EUR",
    status: "sent",
    createdAt: "2024-01-15",
    validUntil: "2024-02-15",
  },
  {
    id: "OFF-2024-002",
    title: "Consultanță marketing Q1",
    client: "Marketing Pro",
    total: 1200,
    currency: "EUR",
    status: "accepted",
    createdAt: "2024-01-14",
    validUntil: "2024-02-14",
  },
  {
    id: "OFF-2024-003",
    title: "Aplicație mobilă MVP",
    client: "StartupXYZ",
    total: 8000,
    currency: "EUR",
    status: "draft",
    createdAt: "2024-01-12",
    validUntil: "2024-02-12",
  },
  {
    id: "OFF-2024-004",
    title: "Mentenanță website - pachet anual",
    client: "Restaurant La Bella",
    total: 600,
    currency: "EUR",
    status: "sent",
    createdAt: "2024-01-10",
    validUntil: "2024-02-10",
  },
  {
    id: "OFF-2024-005",
    title: "Logo și identitate vizuală",
    client: "Florin Popescu PFA",
    total: 450,
    currency: "EUR",
    status: "rejected",
    createdAt: "2024-01-08",
    validUntil: "2024-02-08",
  },
];

const statusConfig = {
  draft: { label: "Ciornă", icon: Clock, className: "bg-muted text-muted-foreground" },
  sent: { label: "Trimis", icon: AlertCircle, className: "bg-primary/10 text-primary" },
  accepted: { label: "Acceptat", icon: CheckCircle2, className: "bg-success/10 text-success" },
  rejected: { label: "Respins", icon: XCircle, className: "bg-destructive/10 text-destructive" },
};

const OffersList = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");

  const filteredOffers = offers.filter((offer) => {
    const matchesSearch = 
      offer.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      offer.client.toLowerCase().includes(searchQuery.toLowerCase()) ||
      offer.id.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesStatus = statusFilter === "all" || offer.status === statusFilter;
    
    return matchesSearch && matchesStatus;
  });

  return (
    <AppLayout>
      <div className="p-6 lg:p-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
          <div>
            <h1 className="text-2xl lg:text-3xl font-bold text-foreground">Oferte</h1>
            <p className="text-muted-foreground mt-1">Gestionează toate ofertele tale într-un singur loc.</p>
          </div>
          <Link to="/app/offers/new">
            <Button variant="accent" size="lg">
              <Plus className="w-5 h-5" />
              Creează ofertă
            </Button>
          </Link>
        </div>

        {/* Filters */}
        <div className="flex flex-col sm:flex-row gap-4 mb-6">
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input
              placeholder="Caută după nume, client sau ID..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10"
            />
          </div>
          <div className="flex items-center gap-2">
            <Filter className="w-4 h-4 text-muted-foreground" />
            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger className="w-[160px]">
                <SelectValue placeholder="Status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Toate</SelectItem>
                <SelectItem value="draft">Ciornă</SelectItem>
                <SelectItem value="sent">Trimis</SelectItem>
                <SelectItem value="accepted">Acceptat</SelectItem>
                <SelectItem value="rejected">Respins</SelectItem>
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
                  <th className="text-left text-sm font-medium text-muted-foreground px-6 py-4">Nr. ofertă</th>
                  <th className="text-left text-sm font-medium text-muted-foreground px-6 py-4">Titlu</th>
                  <th className="text-left text-sm font-medium text-muted-foreground px-6 py-4">Client</th>
                  <th className="text-left text-sm font-medium text-muted-foreground px-6 py-4">Valoare</th>
                  <th className="text-left text-sm font-medium text-muted-foreground px-6 py-4">Status</th>
                  <th className="text-left text-sm font-medium text-muted-foreground px-6 py-4">Dată</th>
                  <th className="text-right text-sm font-medium text-muted-foreground px-6 py-4">Acțiuni</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {filteredOffers.map((offer) => {
                  const status = statusConfig[offer.status as keyof typeof statusConfig];
                  return (
                    <tr key={offer.id} className="hover:bg-secondary/30 transition-colors">
                      <td className="px-6 py-4">
                        <span className="font-mono text-sm text-muted-foreground">{offer.id}</span>
                      </td>
                      <td className="px-6 py-4">
                        <Link 
                          to={`/app/offers/${offer.id}`}
                          className="font-medium text-foreground hover:text-primary transition-colors"
                        >
                          {offer.title}
                        </Link>
                      </td>
                      <td className="px-6 py-4 text-muted-foreground">{offer.client}</td>
                      <td className="px-6 py-4 font-semibold text-foreground">
                        €{offer.total.toLocaleString()}
                      </td>
                      <td className="px-6 py-4">
                        <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium ${status.className}`}>
                          <status.icon className="w-3 h-3" />
                          {status.label}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-sm text-muted-foreground">
                        {new Date(offer.createdAt).toLocaleDateString('ro-RO')}
                      </td>
                      <td className="px-6 py-4 text-right">
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button variant="ghost" size="icon" className="w-8 h-8">
                              <MoreVertical className="w-4 h-4" />
                            </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end">
                            <DropdownMenuItem>
                              <Eye className="w-4 h-4 mr-2" />
                              Vezi oferta
                            </DropdownMenuItem>
                            <DropdownMenuItem>
                              <Edit className="w-4 h-4 mr-2" />
                              Editează
                            </DropdownMenuItem>
                            <DropdownMenuItem>
                              <Copy className="w-4 h-4 mr-2" />
                              Duplichează
                            </DropdownMenuItem>
                            <DropdownMenuSeparator />
                            <DropdownMenuItem>
                              <Download className="w-4 h-4 mr-2" />
                              Descarcă PDF
                            </DropdownMenuItem>
                            <DropdownMenuItem>
                              <Mail className="w-4 h-4 mr-2" />
                              Trimite email
                            </DropdownMenuItem>
                            <DropdownMenuSeparator />
                            <DropdownMenuItem className="text-destructive">
                              <Trash2 className="w-4 h-4 mr-2" />
                              Șterge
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
              <h3 className="text-lg font-medium text-foreground mb-2">Nu am găsit oferte</h3>
              <p className="text-muted-foreground mb-4">
                {searchQuery || statusFilter !== "all" 
                  ? "Încearcă să modifici filtrele de căutare."
                  : "Creează prima ta ofertă pentru a începe."}
              </p>
              {!searchQuery && statusFilter === "all" && (
                <Link to="/app/offers/new">
                  <Button variant="accent">
                    <Plus className="w-4 h-4" />
                    Creează prima ofertă
                  </Button>
                </Link>
              )}
            </div>
          )}
        </div>
      </div>
    </AppLayout>
  );
};

export default OffersList;
