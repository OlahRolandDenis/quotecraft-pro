// src/pages/GDPR.tsx
import { useTranslation } from "react-i18next";
import LegalLayout from "@/components/layout/Legallayout";

const GDPR = () => {
  const { t } = useTranslation();

  const sections = [
    {
      title: t('gdpr.s1title', 'Conformitatea cu GDPR'),
      content: t('gdpr.s1', 'OfferCraft respectă Regulamentul General privind Protecția Datelor (GDPR — Regulamentul UE 2016/679) și legislația română de implementare (Legea 190/2018).'),
    },
    {
      title: t('gdpr.s2title', 'Operatorul de date'),
      content: [
        t('gdpr.s2a', 'Denumire: OfferCraft S.R.L.'),
        t('gdpr.s2b', 'Adresă: București, România'),
        t('gdpr.s2c', 'Email DPO: privacy@offercraft.io'),
      ],
    },
    {
      title: t('gdpr.s3title', 'Principii de prelucrare'),
      content: [
        t('gdpr.s3a', 'Legalitate, echitate și transparență: prelucrăm datele doar pe baze legale clare.'),
        t('gdpr.s3b', 'Limitarea scopului: datele sunt colectate pentru scopuri determinate și nu sunt utilizate altfel.'),
        t('gdpr.s3c', 'Minimizarea datelor: colectăm doar datele strict necesare pentru furnizarea serviciului.'),
        t('gdpr.s3d', 'Exactitate: menținem datele exacte și le actualizăm când este necesar.'),
        t('gdpr.s3e', 'Limitarea stocării: ștergem datele când nu mai sunt necesare.'),
      ],
    },
    {
      title: t('gdpr.s4title', 'Drepturile persoanelor vizate'),
      content: [
        t('gdpr.s4a', 'Dreptul de acces (Art. 15): poți obține o copie a datelor tale. Răspundem în 30 de zile.'),
        t('gdpr.s4b', 'Dreptul la rectificare (Art. 16): poți corecta datele incorecte din Setări sau prin email.'),
        t('gdpr.s4c', 'Dreptul la ștergere / dreptul de a fi uitat (Art. 17): poți solicita ștergerea contului.'),
        t('gdpr.s4d', 'Dreptul la restricționarea prelucrării (Art. 18): în anumite circumstanțe.'),
        t('gdpr.s4e', 'Dreptul la portabilitatea datelor (Art. 20): poți exporta datele în format JSON/CSV.'),
        t('gdpr.s4f', 'Dreptul de opoziție (Art. 21): te poți opune prelucrărilor bazate pe interes legitim.'),
      ],
    },
    {
      title: t('gdpr.s5title', 'Exercitarea drepturilor'),
      content: t('gdpr.s5', 'Trimite o cerere scrisă la privacy@offercraft.io. Vom răspunde în termen de 30 de zile calendaristice. Putem solicita verificarea identității înainte de a procesa cererea.'),
    },
    {
      title: t('gdpr.s6title', 'Transferuri internaționale de date'),
      content: [
        t('gdpr.s6a', 'Firebase (Google): servere situate în Europa (eu-west1). Transferurile extraeuropene sunt protejate prin Clauze Contractuale Standard.'),
        t('gdpr.s6b', 'Stripe: procesor de plăți certificat PCI-DSS, cu garanțiile Data Privacy Framework.'),
        t('gdpr.s6c', 'Nu transferăm date în țări terțe fără garanții adecvate.'),
      ],
    },
    {
      title: t('gdpr.s7title', 'Notificarea incidentelor de securitate'),
      content: t('gdpr.s7', 'În caz de incident de securitate, vom notifica autoritățile competente (ANSPDCP) în termen de 72 de ore și utilizatorii afectați fără întârzieri nejustificate.'),
    },
    {
      title: t('gdpr.s8title', 'Autoritatea de supraveghere'),
      content: t('gdpr.s8', 'Autoritatea Națională de Supraveghere a Prelucrării Datelor cu Caracter Personal (ANSPDCP) — B-dul G-ral. Gheorghe Magheru 28–30, Sector 1, București. Website: www.dataprotection.ro'),
    },
  ];

  return (
    <LegalLayout
      titleKey="legal.gdprTitle"
      subtitleKey="legal.gdprSubtitle"
      lastUpdated="1 Ianuarie 2026"
      sections={sections}
    />
  );
};

export default GDPR;