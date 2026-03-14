// src/pages/Terms.tsx
import { useTranslation } from "react-i18next";
import LegalLayout from "@/components/layout/Legallayout";

const Terms = () => {
  const { t } = useTranslation();

  // Section titles and content adapt to language
  const sections = [
    {
      title: t('terms.s1title', 'Acceptarea termenilor'),
      content: t('terms.s1', 'Prin accesarea și utilizarea platformei OfferCraft, accepți în totalitate prezentele Termeni și Condiții. Dacă nu ești de acord cu oricare dintre acești termeni, te rugăm să nu utilizezi serviciul.'),
    },
    {
      title: t('terms.s2title', 'Descrierea serviciului'),
      content: t('terms.s2', 'OfferCraft este o platformă SaaS care permite utilizatorilor să creeze, gestioneze și trimită oferte comerciale în format PDF. Serviciul este disponibil în versiune gratuită (cu limitări) și versiune Pro (cu acces complet).'),
    },
    {
      title: t('terms.s3title', 'Contul utilizatorului'),
      content: [
        t('terms.s3a', 'Ești responsabil pentru menținerea confidențialității datelor de autentificare ale contului tău.'),
        t('terms.s3b', 'Nu poți transfera contul tău sau drepturile asociate acestuia unei terțe părți.'),
        t('terms.s3c', 'Ne poți notifica imediat dacă suspectezi acces neautorizat la contul tău.'),
        t('terms.s3d', 'Un cont reprezintă un singur utilizator. Partajarea conturilor nu este permisă.'),
      ],
    },
    {
      title: t('terms.s4title', 'Utilizare acceptabilă'),
      content: [
        t('terms.s4a', 'Serviciul poate fi utilizat exclusiv în scopuri legale și în conformitate cu legile aplicabile.'),
        t('terms.s4b', 'Este interzisă utilizarea OfferCraft pentru a crea documente frauduloase sau înșelătoare.'),
        t('terms.s4c', 'Nu vei încerca să accesezi sisteme, date sau rețele la care nu ai autorizare.'),
        t('terms.s4d', 'Nu vei distribui malware, spam sau conținut ilegal prin intermediul platformei.'),
      ],
    },
    {
      title: t('terms.s5title', 'Plăți și abonamente'),
      content: [
        t('terms.s5a', 'Abonamentul Pro se facturează lunar sau anual, în funcție de opțiunea selectată.'),
        t('terms.s5b', 'Plățile sunt procesate securizat prin Stripe. OfferCraft nu stochează datele cardului tău.'),
        t('terms.s5c', 'Anularea abonamentului se poate face oricând din secțiunea Settings.'),
        t('terms.s5d', 'Nu oferim rambursări pentru perioadele parțiale, cu excepția cazurilor prevăzute de lege.'),
      ],
    },
    {
      title: t('terms.s6title', 'Proprietatea intelectuală'),
      content: t('terms.s6', 'OfferCraft și toate elementele sale sunt proprietatea exclusivă a OfferCraft S.R.L. Conținutul creat de utilizatori (ofertele, datele introduse) rămâne proprietatea utilizatorului.'),
    },
    {
      title: t('terms.s7title', 'Limitarea răspunderii'),
      content: t('terms.s7', 'OfferCraft este furnizat „ca atare", fără garanții exprese sau implicite. Nu suntem responsabili pentru pierderi de date, întreruperi de serviciu sau orice alt prejudiciu indirect. Răspunderea noastră maximă este limitată la suma plătită în ultimele 3 luni.'),
    },
    {
      title: t('terms.s8title', 'Rezilierea'),
      content: t('terms.s8', 'OfferCraft poate suspenda sau rezilia contul tău dacă încalci acești termeni. La reziliere, datele tale vor fi păstrate 30 de zile, după care vor fi șterse definitiv.'),
    },
    {
      title: t('terms.s9title', 'Legea aplicabilă'),
      content: t('terms.s9', 'Prezentele Termeni și Condiții sunt guvernate de legislația română. Orice litigiu va fi soluționat de instanțele competente din București, România.'),
    },
  ];

  return (
    <LegalLayout
      titleKey="legal.termsTitle"
      subtitleKey="legal.termsSubtitle"
      lastUpdated="1 Ianuarie 2026"
      sections={sections}
    />
  );
};

export default Terms;