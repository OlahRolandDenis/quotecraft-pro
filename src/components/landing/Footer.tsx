// src/components/landing/Footer.tsx
import { Link, useNavigate, useLocation } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { FileText, Twitter, Linkedin, Github } from "lucide-react";

const Footer = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const location = useLocation();

  // Funcție pentru anchor links
  const handleAnchorClick = (e: React.MouseEvent, sectionId: string) => {
    e.preventDefault();
    if (location.pathname === "/") {
      document.getElementById(sectionId)?.scrollIntoView({ behavior: "smooth" });
    } else {
      navigate(`/#${sectionId}`);
      setTimeout(() => {
        document.getElementById(sectionId)?.scrollIntoView({ behavior: "smooth" });
      }, 100);
    }
  };

  // Funcție pentru Pricing (se comportă diferit)
  const handlePricingClick = (e: React.MouseEvent) => {
    e.preventDefault();
    if (location.pathname === "/") {
      document.getElementById("pricing")?.scrollIntoView({ behavior: "smooth" });
    } else {
      navigate("/#pricing");
      setTimeout(() => {
        document.getElementById("pricing")?.scrollIntoView({ behavior: "smooth" });
      }, 100);
    }
  };

  // Page links (scroll to top)
  const handlePageLink = () => {
    window.scrollTo({ top: 0, behavior: "instant" });
  };

  return (
    <footer className="bg-foreground text-background py-16">
      <div className="section-container">
        <div className="grid md:grid-cols-4 gap-8 lg:gap-12 mb-12">
          {/* Brand */}
          <div className="md:col-span-1">
            <Link to="/" onClick={handlePageLink} className="flex items-center gap-2 mb-4">
              <div className="w-9 h-9 rounded-lg bg-primary flex items-center justify-center">
                <FileText className="w-5 h-5 text-primary-foreground" />
              </div>
              <span className="text-xl font-bold">OfferCraft</span>
            </Link>
            <p className="text-background/70 text-sm mb-4">{t('footer.tagline')}</p>
            <div className="flex gap-4">
              <a href="https://twitter.com" target="_blank" rel="noopener noreferrer"
                className="text-background/60 hover:text-background transition-colors">
                <Twitter className="w-5 h-5" />
              </a>
              <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer"
                className="text-background/60 hover:text-background transition-colors">
                <Linkedin className="w-5 h-5" />
              </a>
              <a href="https://github.com" target="_blank" rel="noopener noreferrer"
                className="text-background/60 hover:text-background transition-colors">
                <Github className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Product — anchor links */}
          <div>
            <h4 className="font-semibold mb-4">{t('footer.product')}</h4>
            <ul className="space-y-3 text-sm text-background/70">
              <li>
                <a href="#features" onClick={(e) => handleAnchorClick(e, "features")}
                  className="hover:text-background transition-colors cursor-pointer">
                  {t('footer.features')}
                </a>
              </li>
              <li>
                {/* Pricing DUCE LA SECTIUNEA #pricing */}
                <a href="#pricing" onClick={handlePricingClick}
                  className="hover:text-background transition-colors cursor-pointer">
                  {t('footer.pricing')}
                </a>
              </li>
              <li>
                <a href="#how-it-works" onClick={(e) => handleAnchorClick(e, "how-it-works")}
                  className="hover:text-background transition-colors cursor-pointer">
                  {t('footer.howItWorks')}
                </a>
              </li>
              <li>
                <a href="#faq" onClick={(e) => handleAnchorClick(e, "faq")}
                  className="hover:text-background transition-colors cursor-pointer">
                  {t('footer.faq')}
                </a>
              </li>
            </ul>
          </div>

          {/* Company — page links */}
          <div>
            <h4 className="font-semibold mb-4">{t('footer.company')}</h4>
            <ul className="space-y-3 text-sm text-background/70">
              <li>
                <Link to="/about" onClick={handlePageLink}
                  className="hover:text-background transition-colors">
                  {t('footer.about')}
                </Link>
              </li>
              <li>
                <Link to="/blog" onClick={handlePageLink}
                  className="hover:text-background transition-colors">
                  {t('footer.blog')}
                </Link>
              </li>
              <li>
                <Link to="/contact" onClick={handlePageLink}
                  className="hover:text-background transition-colors">
                  {t('footer.contact')}
                </Link>
              </li>
            </ul>
          </div>

          {/* Legal — page links */}
          <div>
            <h4 className="font-semibold mb-4">{t('footer.legal')}</h4>
            <ul className="space-y-3 text-sm text-background/70">
              <li>
                <Link to="/terms" onClick={handlePageLink}
                  className="hover:text-background transition-colors">
                  {t('footer.terms')}
                </Link>
              </li>
              <li>
                <Link to="/privacy" onClick={handlePageLink}
                  className="hover:text-background transition-colors">
                  {t('footer.privacy')}
                </Link>
              </li>
              <li>
                <Link to="/cookies" onClick={handlePageLink}
                  className="hover:text-background transition-colors">
                  {t('footer.cookies')}
                </Link>
              </li>
              <li>
                <Link to="/gdpr" onClick={handlePageLink}
                  className="hover:text-background transition-colors">
                  {t('footer.gdpr')}
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-8 border-t border-background/10 flex items-center justify-center text-sm text-background/50">
          <p>{t('footer.copyright')}</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;