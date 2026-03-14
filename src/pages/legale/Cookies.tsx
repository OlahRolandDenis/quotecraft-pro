// src/pages/Cookies.tsx
import { useTranslation } from "react-i18next";
import LegalLayout from "@/components/layout/Legallayout";

const Cookies = () => {
  const { t } = useTranslation();

  const sections = [
    {
      title: t('cookies.s1title', 'Ce sunt cookie-urile'),
      content: t('cookies.s1', 'Cookie-urile sunt fișiere text mici stocate pe dispozitivul tău când vizitezi un site web. OfferCraft utilizează cookie-uri într-un mod limitat și transparent.'),
    },
    {
      title: t('cookies.s2title', 'Cookie-uri esențiale (necesare)'),
      content: [
        t('cookies.s2a', 'Session token: menține sesiunea autentificată. Esențial pentru funcționarea aplicației.'),
        t('cookies.s2b', 'CSRF protection: protejează împotriva atacurilor cross-site. Esențial pentru securitate.'),
        t('cookies.s2c', 'Preferințe limbă: memorează limba selectată (ro/en/de). Durată: 1 an.'),
        t('cookies.s2d', 'Preferințe UI (temă light/dark). Durată: 1 an.'),
        t('cookies.s2e', 'Aceste cookie-uri nu pot fi dezactivate — fără ele, serviciul nu funcționează.'),
      ],
    },
    {
      title: t('cookies.s3title', 'Cookie-uri analitice (opționale)'),
      content: [
        t('cookies.s3a', 'Utilizăm Firebase Analytics pentru a înțelege cum este utilizată platforma.'),
        t('cookies.s3b', 'Datele colectate sunt anonimizate și agregate — nu pot fi asociate cu o persoană.'),
        t('cookies.s3c', 'Aceste date ne ajută să îmbunătățim produsul. Poți refuza utilizarea lor.'),
      ],
    },
    {
      title: t('cookies.s4title', 'Cookie-uri de la terți'),
      content: [
        t('cookies.s4a', 'Stripe: utilizat pentru procesarea plăților. Stripe poate seta cookie-uri proprii.'),
        t('cookies.s4b', 'Google reCAPTCHA: utilizat ocazional pentru prevenirea spam-ului la înregistrare.'),
        t('cookies.s4c', 'Nu utilizăm cookie-uri de la rețele sociale sau platforme publicitare.'),
      ],
    },
    {
      title: t('cookies.s5title', 'Gestionarea cookie-urilor'),
      content: [
        t('cookies.s5a', 'Poți controla cookie-urile prin setările browserului tău (Chrome, Firefox, Safari, Edge).'),
        t('cookies.s5b', 'Poți șterge cookie-urile existente oricând din setările browserului.'),
        t('cookies.s5c', 'Dezactivarea cookie-urilor esențiale va afecta funcționarea platformei.'),
      ],
    },
    {
      title: t('cookies.s6title', 'Durata de viață'),
      content: [
        t('cookies.s6a', 'Cookie-uri de sesiune: expiră când închizi browserul.'),
        t('cookies.s6b', 'Cookie-uri persistente: 30 de zile (autentificare) sau 1 an (preferințe).'),
        t('cookies.s6c', 'Cookie-uri analitice: maxim 2 ani (conform Firebase Analytics).'),
      ],
    },
  ];

  return (
    <LegalLayout
      titleKey="legal.cookiesTitle"
      subtitleKey="legal.cookiesSubtitle"
      lastUpdated="1 Ianuarie 2026"
      sections={sections}
    />
  );
};

export default Cookies;