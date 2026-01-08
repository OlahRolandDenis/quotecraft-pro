import { Clock, Palette, Archive, FileText, Mail, Copy } from "lucide-react";

const features = [
  {
    icon: Clock,
    title: "Economisești timp",
    description: "Nu mai pierzi ore formatând Word sau Excel. Completezi un formular simplu și primești un PDF profesionist.",
  },
  {
    icon: Palette,
    title: "Arăți profesionist",
    description: "Template-uri moderne și branduite cu logo-ul tău. Fiecare ofertă reflectă identitatea firmei tale.",
  },
  {
    icon: Archive,
    title: "Totul salvat",
    description: "Istoric complet de oferte. Găsești orice ofertă din trecut într-o secundă.",
  },
  {
    icon: FileText,
    title: "Calcule automate",
    description: "Subtotal, discount, TVA și total final - calculate automat. Zero erori de matematică.",
  },
  {
    icon: Mail,
    title: "Trimite instant",
    description: "Generezi PDF-ul și îl trimiți direct prin email clientului. Un singur click.",
  },
  {
    icon: Copy,
    title: "Duplichează rapid",
    description: "Ai o ofertă similară? Duplic-o, modifică ce trebuie și gata. Eficiență maximă.",
  },
];

const Features = () => {
  return (
    <section id="features" className="py-20 lg:py-32 bg-secondary/30">
      <div className="section-container">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">
            Tot ce ai nevoie pentru oferte impecabile
          </h2>
          <p className="text-lg text-muted-foreground">
            Funcționalități gândite pentru freelanceri și antreprenori care vor să economisească timp și să arate profesionist.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {features.map((feature, index) => (
            <div
              key={feature.title}
              className="feature-card group"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                <feature.icon className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-lg font-semibold text-foreground mb-2">
                {feature.title}
              </h3>
              <p className="text-muted-foreground">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
