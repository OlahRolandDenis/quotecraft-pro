// src/pages/Privacy.tsx
import { useTranslation } from "react-i18next";
import LegalLayout from "@/components/layout/Legallayout";

const Privacy = () => {
  const { t } = useTranslation();

  const sections = [
    {
      title: t('privacy.s1title', 'Ce date colectăm'),
      content: [
        t('privacy.s1a', 'Date de cont: nume, adresă de email, parolă (stocată criptat), data înregistrării.'),
        t('privacy.s1b', 'Date de profil companie: denumire, CUI, adresă, date bancare — introduse voluntar.'),
        t('privacy.s1c', 'Date despre oferte: titlu, produse/servicii, prețuri, datele clienților tăi.'),
        t('privacy.s1d', 'Date tehnice: adresă IP, tip browser, sistem de operare, pagini vizitate.'),
        t('privacy.s1e', 'Date de plată: procesate exclusiv prin Stripe. Nu stocăm datele cardului.'),
      ],
    },
    {
      title: t('privacy.s2title', 'Cum folosim datele'),
      content: [
        t('privacy.s2a', 'Pentru a furniza și îmbunătăți serviciile OfferCraft.'),
        t('privacy.s2b', 'Pentru a procesa plățile și a gestiona abonamentele.'),
        t('privacy.s2c', 'Pentru a-ți trimite notificări importante despre cont sau serviciu.'),
        t('privacy.s2d', 'Nu vindem, nu închiriem și nu partajăm datele tale cu terți în scop comercial.'),
      ],
    },
    {
      title: t('privacy.s3title', 'Temeiul legal al prelucrării'),
      content: [
        t('privacy.s3a', 'Executarea contractului: prelucrăm datele necesare furnizării serviciului.'),
        t('privacy.s3b', 'Consimțământul: pentru comunicări de marketing (poți retrage oricând).'),
        t('privacy.s3c', 'Interesul legitim: pentru securitate și îmbunătățirea serviciului.'),
        t('privacy.s3d', 'Obligații legale: în cazul în care legislația ne impune păstrarea anumitor date.'),
      ],
    },
    {
      title: t('privacy.s4title', 'Stocarea și securitatea datelor'),
      content: t('privacy.s4', 'Datele sunt stocate pe servere securizate ale Firebase (Google Cloud), situate în Europa. Utilizăm criptare TLS pentru transmisie și criptare la repaus pentru datele sensibile.'),
    },
    {
      title: t('privacy.s5title', 'Durata retenției'),
      content: [
        t('privacy.s5a', 'Date de cont activ: pe toată durata utilizării serviciului.'),
        t('privacy.s5b', 'Date după ștergerea contului: 30 de zile, apoi șterse definitiv.'),
        t('privacy.s5c', 'Date de facturare: 7 ani, conform obligațiilor contabile legale.'),
        t('privacy.s5d', 'Jurnale tehnice: maxim 90 de zile.'),
      ],
    },
    {
      title: t('privacy.s6title', 'Drepturile tale'),
      content: [
        t('privacy.s6a', 'Dreptul de acces: poți solicita o copie a tuturor datelor tale.'),
        t('privacy.s6b', 'Dreptul de rectificare: poți corecta datele incorecte direct din setări.'),
        t('privacy.s6c', 'Dreptul la ștergere: poți cere ștergerea contului și a tuturor datelor asociate.'),
        t('privacy.s6d', 'Dreptul la portabilitate: poți exporta datele tale în format JSON sau CSV.'),
        t('privacy.s6e', 'Poți exercita aceste drepturi scriind la privacy@offercraft.io.'),
      ],
    },
    {
      title: t('privacy.s7title', 'Cookie-uri'),
      content: t('privacy.s7', 'Utilizăm cookie-uri esențiale pentru funcționarea serviciului și cookie-uri analitice (cu consimțământ). Nu utilizăm cookie-uri de tracking publicitar.'),
    },
    {
      title: t('privacy.s8title', 'Contact și plângeri'),
      content: t('privacy.s8', 'Pentru întrebări despre prelucrarea datelor, contactează-ne la privacy@offercraft.io. Ai dreptul să depui plângere la ANSPDCP dacă consideri că drepturile tale au fost încălcate.'),
    },
  ];

  return (
    <LegalLayout
      titleKey="legal.privacyTitle"
      subtitleKey="legal.privacySubtitle"
      lastUpdated="1 Ianuarie 2026"
      sections={sections}
    />
  );
};

export default Privacy;