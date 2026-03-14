// src/pages/app/EditOffer.tsx
import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { Loader2 } from "lucide-react";
import CreateOffer from "./CreateOffer";
import { useToast } from "@/hooks/use-toast";
import { useAuth } from "@/contexts/AuthContext";
import { getOffer } from "@/services/firestore";
import type { Offer } from "@/services/firestore";

const EditOffer = () => {
  const { t } = useTranslation();
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { toast } = useToast();
  const { user } = useAuth();

  const [loading, setLoading] = useState(true);
  const [offerData, setOfferData] = useState<Offer | null>(null);

  useEffect(() => {
    loadOffer();
  }, [id, user]);

  const loadOffer = async () => {
    if (!id || !user) return;
    try {
      setLoading(true);
      const data = await getOffer(id);
      if (data && data.userId === user.uid) {
        setOfferData(data);
      } else {
        toast({
          title: t("common.error"),
          description: t("createOffer.errorLoad"),
          variant: "destructive",
        });
        navigate("/app/offers");
      }
    } catch (error) {
      console.error("Error loading offer:", error);
      toast({
        title: t("common.error"),
        description: t("createOffer.errorLoad"),
        variant: "destructive",
      });
      navigate("/app/offers");
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-screen">
        <Loader2 className="w-8 h-8 animate-spin text-primary" />
      </div>
    );
  }

  return <CreateOffer editData={offerData} />;
};

export default EditOffer;