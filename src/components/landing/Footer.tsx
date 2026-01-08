import { Link } from "react-router-dom";
import { FileText, Twitter, Linkedin, Github } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-foreground text-background py-16">
      <div className="section-container">
        <div className="grid md:grid-cols-4 gap-8 lg:gap-12 mb-12">
          {/* Brand */}
          <div className="md:col-span-1">
            <Link to="/" className="flex items-center gap-2 mb-4">
              <div className="w-9 h-9 rounded-lg bg-primary flex items-center justify-center">
                <FileText className="w-5 h-5 text-primary-foreground" />
              </div>
              <span className="text-xl font-bold">OfferCraft</span>
            </Link>
            <p className="text-background/70 text-sm mb-4">
              Cel mai simplu mod de a genera oferte profesionale pentru afacerea ta.
            </p>
            <div className="flex gap-4">
              <a href="#" className="text-background/60 hover:text-background transition-colors">
                <Twitter className="w-5 h-5" />
              </a>
              <a href="#" className="text-background/60 hover:text-background transition-colors">
                <Linkedin className="w-5 h-5" />
              </a>
              <a href="#" className="text-background/60 hover:text-background transition-colors">
                <Github className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Product */}
          <div>
            <h4 className="font-semibold mb-4">Produs</h4>
            <ul className="space-y-3 text-sm text-background/70">
              <li><a href="#features" className="hover:text-background transition-colors">Funcționalități</a></li>
              <li><Link to="/pricing" className="hover:text-background transition-colors">Prețuri</Link></li>
              <li><a href="#" className="hover:text-background transition-colors">Integrări</a></li>
              <li><a href="#" className="hover:text-background transition-colors">API</a></li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="font-semibold mb-4">Companie</h4>
            <ul className="space-y-3 text-sm text-background/70">
              <li><a href="#" className="hover:text-background transition-colors">Despre noi</a></li>
              <li><a href="#" className="hover:text-background transition-colors">Blog</a></li>
              <li><a href="#" className="hover:text-background transition-colors">Cariere</a></li>
              <li><a href="#" className="hover:text-background transition-colors">Contact</a></li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h4 className="font-semibold mb-4">Legal</h4>
            <ul className="space-y-3 text-sm text-background/70">
              <li><a href="#" className="hover:text-background transition-colors">Termeni și condiții</a></li>
              <li><a href="#" className="hover:text-background transition-colors">Politica de confidențialitate</a></li>
              <li><a href="#" className="hover:text-background transition-colors">Cookies</a></li>
              <li><a href="#" className="hover:text-background transition-colors">GDPR</a></li>
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="pt-8 border-t border-background/10 flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-background/60">
          <p>© 2026 OfferCraft. Toate drepturile rezervate.</p>
          <p>Făcut cu ❤️ în România</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
