import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowRight, Play, CheckCircle2 } from "lucide-react";

const Hero = () => {
  return (
    <section className="relative pt-32 pb-20 lg:pt-40 lg:pb-32 overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 bg-hero-pattern opacity-50" />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[600px] bg-gradient-radial from-primary/10 via-transparent to-transparent" />
      
      <div className="section-container relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-8 animate-fade-in">
            <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
            Simplu. Rapid. Profesionist.
          </div>

          {/* Heading */}
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-foreground leading-tight mb-6 animate-fade-in">
            Generează oferte profesionale{" "}
            <span className="gradient-text">în 30 de secunde</span>
          </h1>

          {/* Subheading */}
          <p className="text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto mb-8 animate-fade-in animation-delay-200">
            Introdu datele tale, adaugă produsele sau serviciile, apasă Generate și 
            ai un PDF profesionist gata de trimis clientului.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12 animate-fade-in animation-delay-400">
            <Link to="/signup">
              <Button variant="hero" size="xl" className="group">
                Începe gratuit
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Button>
            </Link>
            <Button variant="glass" size="xl" className="group">
              <Play className="w-5 h-5" />
              Vezi un demo
            </Button>
          </div>

          {/* Trust Indicators */}
          <div className="flex flex-wrap items-center justify-center gap-6 text-sm text-muted-foreground animate-fade-in animation-delay-600">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-5 h-5 text-success" />
              <span>Gratuit pentru 3 oferte/lună</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-5 h-5 text-success" />
              <span>Fără card bancar</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-5 h-5 text-success" />
              <span>Export PDF instant</span>
            </div>
          </div>
        </div>

        {/* Hero Image / Preview */}
        <div className="mt-16 lg:mt-24 animate-fade-in animation-delay-600">
          <div className="relative max-w-5xl mx-auto">
            {/* Glow effect */}
            <div className="absolute -inset-4 bg-gradient-to-r from-primary/20 via-primary/10 to-primary/20 rounded-3xl blur-3xl" />
            
            {/* Main preview card */}
            <div className="relative glass-card rounded-2xl p-2 sm:p-4">
              <div className="bg-card rounded-xl overflow-hidden shadow-lg">
                {/* Browser-like header */}
                <div className="bg-secondary/50 px-4 py-3 flex items-center gap-2 border-b border-border/50">
                  <div className="flex gap-1.5">
                    <div className="w-3 h-3 rounded-full bg-destructive/60" />
                    <div className="w-3 h-3 rounded-full bg-warning/60" />
                    <div className="w-3 h-3 rounded-full bg-success/60" />
                  </div>
                  <div className="flex-1 mx-4">
                    <div className="bg-background rounded-md px-3 py-1.5 text-xs text-muted-foreground max-w-md mx-auto">
                      app.offercraft.ro/offers/new
                    </div>
                  </div>
                </div>
                
                {/* Preview content */}
                <div className="p-6 sm:p-8 bg-gradient-to-br from-background to-secondary/20">
                  <div className="grid lg:grid-cols-3 gap-6">
                    {/* Left sidebar - form preview */}
                    <div className="lg:col-span-2 space-y-4">
                      <div className="flex items-center justify-between">
                        <div className="h-6 w-40 bg-primary/20 rounded animate-pulse" />
                        <div className="h-8 w-24 bg-accent/30 rounded-lg" />
                      </div>
                      
                      {/* Table preview */}
                      <div className="bg-card rounded-lg border border-border p-4 space-y-3">
                        <div className="grid grid-cols-5 gap-3 text-xs font-medium text-muted-foreground pb-2 border-b border-border">
                          <div>Descriere</div>
                          <div>Cantitate</div>
                          <div>Unitate</div>
                          <div>Preț unitar</div>
                          <div>Subtotal</div>
                        </div>
                        {[1, 2, 3].map((i) => (
                          <div key={i} className="grid grid-cols-5 gap-3">
                            <div className="h-8 bg-secondary rounded animate-pulse" style={{ animationDelay: `${i * 100}ms` }} />
                            <div className="h-8 bg-secondary rounded animate-pulse" style={{ animationDelay: `${i * 100 + 50}ms` }} />
                            <div className="h-8 bg-secondary rounded animate-pulse" style={{ animationDelay: `${i * 100 + 100}ms` }} />
                            <div className="h-8 bg-secondary rounded animate-pulse" style={{ animationDelay: `${i * 100 + 150}ms` }} />
                            <div className="h-8 bg-primary/20 rounded animate-pulse" style={{ animationDelay: `${i * 100 + 200}ms` }} />
                          </div>
                        ))}
                      </div>
                    </div>
                    
                    {/* Right sidebar - totals */}
                    <div className="bg-primary/5 rounded-lg p-4 space-y-4">
                      <div className="text-sm font-medium text-foreground">Sumar</div>
                      <div className="space-y-2">
                        <div className="flex justify-between text-sm">
                          <span className="text-muted-foreground">Subtotal</span>
                          <span className="h-4 w-20 bg-secondary rounded animate-pulse" />
                        </div>
                        <div className="flex justify-between text-sm">
                          <span className="text-muted-foreground">TVA (19%)</span>
                          <span className="h-4 w-16 bg-secondary rounded animate-pulse" />
                        </div>
                        <div className="flex justify-between text-base font-semibold pt-2 border-t border-border">
                          <span>Total</span>
                          <span className="h-5 w-24 bg-primary/30 rounded animate-pulse" />
                        </div>
                      </div>
                      <div className="h-10 bg-accent rounded-lg animate-pulse" />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
