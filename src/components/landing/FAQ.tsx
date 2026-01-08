import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  {
    question: "Este cu adevărat gratuit să încep?",
    answer: "Da! Planul Free îți permite să creezi până la 3 oferte pe lună, fără să introduci cardul. Este perfect pentru a testa aplicația și a vedea dacă ți se potrivește.",
  },
  {
    question: "Ce se întâmplă după ce ating limita de oferte gratuite?",
    answer: "Poți face upgrade la planul Pro pentru oferte nelimitate. Ofertele existente rămân salvate și accesibile, doar crearea de oferte noi este limitată.",
  },
  {
    question: "Pot personaliza template-ul PDF?",
    answer: "Da! Poți încărca logo-ul firmei tale și în planul Pro ai acces la template-uri premium și culori personalizate pentru a reflecta identitatea brandului tău.",
  },
  {
    question: "Cum trimit oferta clientului?",
    answer: "După ce generezi PDF-ul, poți să-l descarci sau să-l trimiți direct prin email din aplicație. Clientul primește oferta ca atașament profesionist.",
  },
  {
    question: "Pot anula abonamentul oricând?",
    answer: "Absolut! Nu există contract pe termen lung. Poți anula sau face downgrade la planul Free oricând dorești, fără penalizări.",
  },
  {
    question: "Datele mele sunt în siguranță?",
    answer: "Da, securitatea este prioritatea noastră. Toate datele sunt criptate și stocate în siguranță. Nu le partajăm niciodată cu terți.",
  },
  {
    question: "Funcționează pe telefon?",
    answer: "Da! Aplicația este complet responsive și poți crea oferte de pe orice dispozitiv - laptop, tabletă sau telefon.",
  },
];

const FAQ = () => {
  return (
    <section id="faq" className="py-20 lg:py-32">
      <div className="section-container">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">
            Întrebări frecvente
          </h2>
          <p className="text-lg text-muted-foreground">
            Ai întrebări? Găsești aici răspunsurile la cele mai comune întrebări.
          </p>
        </div>

        {/* FAQ Accordion */}
        <div className="max-w-3xl mx-auto">
          <Accordion type="single" collapsible className="space-y-4">
            {faqs.map((faq, index) => (
              <AccordionItem
                key={index}
                value={`item-${index}`}
                className="bg-card border border-border rounded-xl px-6 data-[state=open]:shadow-lg transition-shadow"
              >
                <AccordionTrigger className="text-left font-semibold hover:no-underline py-5">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground pb-5">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  );
};

export default FAQ;
