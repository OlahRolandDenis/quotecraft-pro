// src/components/app/UpgradePrompt.tsx
import { useTranslation } from "react-i18next";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Crown, X } from "lucide-react";
import { useState } from "react";

interface UpgradePromptProps {
  currentPlan: string;
  offersUsed: number;
  offersLimit: number;
  feature?: string;
}

const UpgradePrompt = ({ currentPlan, offersUsed, offersLimit, feature }: UpgradePromptProps) => {
  const { t } = useTranslation();
  const [dismissed, setDismissed] = useState(false);

  if (dismissed) return null;

  const isFree = currentPlan === "free";

  const title = isFree ? t("upgrade.freeTitle") : t("upgrade.businessTitle");

  const description = isFree
    ? feature
      ? t("upgrade.freeDescFeature", { feature })
      : t("upgrade.freeDescLimit", { used: offersUsed, limit: offersLimit })
    : feature
    ? t("upgrade.businessDescFeature", { feature })
    : t("upgrade.businessDescDefault");

  const cta = isFree ? t("upgrade.freeCta") : t("upgrade.businessCta");

  return (
    <div className="bg-gradient-to-r from-primary/10 to-primary/5 border border-primary/20 rounded-xl p-4 mb-6 relative">
      <button
        onClick={() => setDismissed(true)}
        className="absolute right-3 top-3 text-muted-foreground hover:text-foreground"
      >
        <X className="w-4 h-4" />
      </button>

      <div className="flex items-start gap-3">
        <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0">
          <Crown className="w-5 h-5 text-primary" />
        </div>
        <div className="flex-1">
          <h3 className="font-semibold text-foreground mb-1">{title}</h3>
          <p className="text-sm text-muted-foreground mb-3">{description}</p>
          <div className="flex items-center gap-3">
            <Link to="/pricing">
              <Button variant="accent" size="sm">
                {cta}
              </Button>
            </Link>
            <Link to="/pricing">
              <Button variant="ghost" size="sm">
                {t("upgrade.seePlans")}
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UpgradePrompt;