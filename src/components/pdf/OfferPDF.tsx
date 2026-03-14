// src/components/pdf/OfferPDF.tsx
import { Document, Page, Text, View, StyleSheet, Image, Font } from '@react-pdf/renderer';
import type { OfferItem, CompanyProfile } from '@/services/firestore';

// ─── FONT: Inter cu latin-ext suportă diacritice RO/DE ───────────────────────
// Helvetica (built-in) NU are ă â î ș ț Ă Â Î Ș Ț → apar spații goale.
Font.register({
  family: 'Inter',
  fonts: [
    { src: 'https://cdn.jsdelivr.net/npm/@fontsource/inter@5.0.8/files/inter-latin-ext-400-normal.woff2', fontWeight: 400 },
    { src: 'https://cdn.jsdelivr.net/npm/@fontsource/inter@5.0.8/files/inter-latin-ext-500-normal.woff2', fontWeight: 500 },
    { src: 'https://cdn.jsdelivr.net/npm/@fontsource/inter@5.0.8/files/inter-latin-ext-700-normal.woff2', fontWeight: 700 },
  ],
});
Font.registerHyphenationCallback(word => [word]);

// ─── TRADUCERI (react-pdf rulează în Worker — fără useTranslation) ────────────
const LABELS = {
  ro: {
    offerLabel: 'OFERTĂ DE PREȚ', offerNo: 'Ofertă #', offerShort: 'OFERTĂ',
    date: 'Data', dateUpper: 'DATA', validUntil: 'Valabilă până',
    validUntilUpper: 'VALABILĂ PÂNĂ', validUntilFull: 'Valabilă până la', validShort: 'Val.',
    defaultTitle: 'Ofertă de preț',
    client: 'CLIENT', to: 'Către', toUpper: 'CĂTRE', forUpper: 'OFERTĂ PENTRU',
    from: 'DE LA', email: 'Email', emailUpper: 'EMAIL',
    titleLabel: 'TITLU',
    description: 'Descriere', qty: 'Cant.', unit: 'U.M.', unitPrice: 'Preț/U', total: 'Total',
    subtotal: 'Subtotal', discount: 'Discount', vat: 'TVA', grandTotal: 'TOTAL',
    notes: 'Note', thankYou: 'Vă mulțumim pentru încrederea acordată.',
    footer: 'Generat cu OfferCraft', priceOffer: 'Ofertă de preț',
  },
  en: {
    offerLabel: 'PRICE OFFER', offerNo: 'Offer #', offerShort: 'OFFER',
    date: 'Date', dateUpper: 'DATE', validUntil: 'Valid until',
    validUntilUpper: 'VALID UNTIL', validUntilFull: 'Valid until', validShort: 'Val.',
    defaultTitle: 'Price Offer',
    client: 'CLIENT', to: 'To', toUpper: 'TO', forUpper: 'OFFER FOR',
    from: 'FROM', email: 'Email', emailUpper: 'EMAIL',
    titleLabel: 'TITLE',
    description: 'Description', qty: 'Qty.', unit: 'Unit', unitPrice: 'Unit price', total: 'Total',
    subtotal: 'Subtotal', discount: 'Discount', vat: 'VAT', grandTotal: 'TOTAL',
    notes: 'Notes', thankYou: 'Thank you for your trust.',
    footer: 'Generated with OfferCraft', priceOffer: 'Price Offer',
  },
  de: {
    offerLabel: 'PREISANGEBOT', offerNo: 'Angebot #', offerShort: 'ANGEBOT',
    date: 'Datum', dateUpper: 'DATUM', validUntil: 'Gültig bis',
    validUntilUpper: 'GÜLTIG BIS', validUntilFull: 'Gültig bis', validShort: 'Gült.',
    defaultTitle: 'Preisangebot',
    client: 'KUNDE', to: 'An', toUpper: 'AN', forUpper: 'ANGEBOT FÜR',
    from: 'VON', email: 'E-Mail', emailUpper: 'E-MAIL',
    titleLabel: 'TITEL',
    description: 'Beschreibung', qty: 'Anz.', unit: 'Einh.', unitPrice: 'Einzelpreis', total: 'Gesamt',
    subtotal: 'Zwischensumme', discount: 'Rabatt', vat: 'MwSt.', grandTotal: 'GESAMT',
    notes: 'Hinweise', thankYou: 'Vielen Dank für Ihr Vertrauen.',
    footer: 'Erstellt mit OfferCraft', priceOffer: 'Preisangebot',
  },
} as const;

interface OfferPDFProps {
  offerTitle: string;
  offerNumber: string;
  validUntil: string;
  currency: string;
  clientName: string;
  clientCompany?: string;
  clientEmail: string;
  clientAddress?: string;
  items: OfferItem[];
  subtotal: number;
  discount: number;
  discountType: 'percent' | 'fixed';
  discountValue: number;
  vat: number;
  vatRate: number;
  total: number;
  notes?: string;
  companyProfile: CompanyProfile | null;
  showWatermark?: boolean;
  template?: { id: string; [key: string]: any };
  colors?: Array<{ name: string; value: string }>;
  lang?: 'ro' | 'en' | 'de';
}

// ─── Color helpers ────────────────────────────────────────────────────────────
const getColor = (colors: any[], name: string, fallback: string) =>
  colors?.find(c => c.name === name)?.value || fallback;

// ─── Template color palettes ──────────────────────────────────────────────────
// corporate: deep navy #0c1a3a + warm gold #c9a84c (elegant, premium)
// modern:    dark slate #111827 + calm teal #0d9488 (clean, professional)
const PALETTES: Record<string, Record<string, string>> = {
  minimal: {
    primary: '#6366F1', accent: '#818CF8', bg: '#FFFFFF',
    headerText: '#FFFFFF', bodyBg: '#F8F9FF', text: '#1E293B', muted: '#64748B',
  },
  corporate: {
    primary: '#0c1a3a', accent: '#c9a84c', bg: '#FFFFFF',
    headerText: '#FFFFFF', bodyBg: '#f5f3ee', text: '#1E293B', muted: '#64748B',
  },
  modern: {
    primary: '#111827', accent: '#0d9488', bg: '#FFFFFF',
    headerText: '#FFFFFF', bodyBg: '#f0fdfa', text: '#1E293B', muted: '#64748B',
  },
  compact: {
    primary: '#065F46', accent: '#10B981', bg: '#FFFFFF',
    headerText: '#FFFFFF', bodyBg: '#F0FDF4', text: '#1E293B', muted: '#64748B',
  },
  creative: {
    primary: '#BE185D', accent: '#F97316', bg: '#FFFFFF',
    headerText: '#FFFFFF', bodyBg: '#FFF7ED', text: '#1E293B', muted: '#64748B',
  },
   elegant: {
    primary: '#1e3a5f',   // navy
    accent: '#d4af37',     // gold
    bg: '#FFFFFF',
    headerText: '#FFFFFF',
    bodyBg: '#faf7f2',     // cream
    text: '#1E293B',
    muted: '#64748B',
  },
  bold: {
    primary: '#7f1d1d',    // dark red
    accent: '#f97316',      // orange
    bg: '#FFFFFF',
    headerText: '#FFFFFF',
    bodyBg: '#fef2f2',      // light red
    text: '#1E293B',
    muted: '#64748B',
  },
  nature: {
    primary: '#2d5a27',    // forest green
    accent: '#a7c957',      // lime
    bg: '#FFFFFF',
    headerText: '#FFFFFF',
    bodyBg: '#f7f9f2',      // off-white greenish
    text: '#1E293B',
    muted: '#64748B',
  },
  tech: {
    primary: '#0f172a',    // dark blue
    accent: '#38bdf8',      // sky blue
    bg: '#FFFFFF',
    headerText: '#FFFFFF',
    bodyBg: '#f8fafc',      // light blueish
    text: '#1E293B',
    muted: '#64748B',
  },
  vintage: {
    primary: '#854d0e',    // brown
    accent: '#b45309',      // amber
    bg: '#FFFFFF',
    headerText: '#FFFFFF',
    bodyBg: '#fef9e7',      // old paper
    text: '#1E293B',
    muted: '#64748B',
  },
};

const OfferPDF = ({
  offerTitle, offerNumber, validUntil, currency,
  clientName, clientCompany, clientEmail, clientAddress,
  items, subtotal, discount, discountType, discountValue,
  vat, vatRate, total, notes,
  companyProfile, showWatermark = false,
  template, colors,
  lang = 'ro',
}: OfferPDFProps) => {
  const templateId = template?.id || 'minimal';
  const palette = PALETTES[templateId] || PALETTES.minimal;
  const L = LABELS[lang] ?? LABELS.ro;

  const P = {
    primary:    colors ? getColor(colors, 'Primary', palette.primary) : palette.primary,
    accent:     colors ? getColor(colors, 'Accent', palette.accent) : palette.accent,
    bg:         colors ? getColor(colors, 'Background', palette.bg) : palette.bg,
    headerText: palette.headerText,
    bodyBg:     palette.bodyBg,
    text:       colors ? getColor(colors, 'Text', palette.text) : palette.text,
    muted:      palette.muted,
    secondary:  colors ? getColor(colors, 'Secondary', palette.primary) : palette.primary,
  };

  const fmt = (n: number) => {
    const sym: Record<string, string> = {
      EUR: '€', RON: 'lei', USD: '$', GBP: '£', CHF: 'Fr.',
      SEK: 'kr', NOK: 'kr', DKK: 'kr', PLN: 'zł', CZK: 'Kč',
      HUF: 'Ft', AED: 'AED', JPY: '¥', CNY: '¥', INR: '₹',
      BRL: 'R$', CAD: 'CA$', AUD: 'A$', NZD: 'NZ$', SGD: 'S$', HKD: 'HK$',
    };
    return `${n.toFixed(2)} ${sym[currency] || currency}`;
  };

  const locale = lang === 'ro' ? 'ro-RO' : lang === 'de' ? 'de-DE' : 'en-GB';
  const today = new Date().toLocaleDateString(locale);
  const company = companyProfile?.companyName || '';

  // ── TEMPLATE: MINIMAL ──────────────────────────────────────────────────────
  // Clean left-sidebar layout: company info in a left column, content on right
  if (templateId === 'minimal') {
    const s = StyleSheet.create({
      page: { flexDirection: 'row', fontSize: 9, fontFamily: 'Inter', backgroundColor: P.bg },
      sidebar: { width: 160, backgroundColor: P.primary, padding: 24, minHeight: '100%' },
      sidebarLogo: { width: 60, height: 60, objectFit: 'contain', marginBottom: 16, borderRadius: 4 },
      sidebarCompany: { fontSize: 13, fontWeight: 'bold', color: '#FFFFFF', marginBottom: 6 },
      sidebarDetail: { fontSize: 8, color: 'rgba(255,255,255,0.65)', marginBottom: 3, lineHeight: 1.4 },
      sidebarDivider: { height: 1, backgroundColor: 'rgba(255,255,255,0.2)', marginVertical: 14 },
      sidebarLabel: { fontSize: 7, color: P.accent, fontWeight: 'bold', marginBottom: 4, letterSpacing: 1 },
      sidebarValue: { fontSize: 9, color: '#FFFFFF', marginBottom: 10 },
      main: { flex: 1, padding: 28 },
      offerNum: { fontSize: 22, fontWeight: 'bold', color: P.primary, marginBottom: 2 },
      offerSub: { fontSize: 9, color: P.muted, marginBottom: 20 },
      title: { fontSize: 16, fontWeight: 'bold', color: P.text, marginBottom: 16, paddingBottom: 12, borderBottomWidth: 1, borderBottomColor: '#E2E8F0' },
      thRow: { flexDirection: 'row', backgroundColor: P.primary, padding: 8, borderRadius: 3, marginBottom: 2 },
      thText: { fontSize: 8, fontWeight: 'bold', color: '#FFFFFF' },
      tdRow: { flexDirection: 'row', paddingVertical: 7, paddingHorizontal: 8, borderBottomWidth: 1, borderBottomColor: '#F1F5F9' },
      tdAlt: { backgroundColor: P.bodyBg },
      tdText: { fontSize: 8.5, color: P.text },
      tdBold: { fontSize: 8.5, fontWeight: 'bold', color: P.primary },
      col1: { width: '45%' }, col2: { width: '12%', textAlign: 'right' },
      col3: { width: '10%', textAlign: 'center' }, col4: { width: '16%', textAlign: 'right' }, col5: { width: '17%', textAlign: 'right' },
      summaryWrap: { marginTop: 12, alignSelf: 'flex-end', width: '45%' },
      sumRow: { flexDirection: 'row', justifyContent: 'space-between', paddingVertical: 5, paddingHorizontal: 10 },
      sumLabel: { fontSize: 9, color: P.muted },
      sumVal: { fontSize: 9, fontWeight: 'bold', color: P.text },
      totalBar: { flexDirection: 'row', justifyContent: 'space-between', backgroundColor: P.primary, padding: 10, borderRadius: 5, marginTop: 6 },
      totalLabel: { fontSize: 11, fontWeight: 'bold', color: '#FFFFFF' },
      totalVal: { fontSize: 13, fontWeight: 'bold', color: P.accent },
      notes: { marginTop: 16, padding: 12, backgroundColor: P.bodyBg, borderRadius: 5, borderLeftWidth: 3, borderLeftColor: P.accent },
      notesTitle: { fontSize: 9, fontWeight: 'bold', color: P.text, marginBottom: 5 },
      notesText: { fontSize: 8, color: P.muted, lineHeight: 1.5 },
      watermark: { position: 'absolute', top: '40%', left: '20%', transform: 'rotate(-45deg)', fontSize: 55, color: '#CBD5E1', opacity: 0.25 },
    });
    return (
      <Document>
        <Page size="A4" style={s.page}>
          {showWatermark && <Text style={s.watermark}>FREE VERSION</Text>}
          <View style={s.sidebar}>
            {companyProfile?.logoUrl && <Image src={companyProfile.logoUrl} style={s.sidebarLogo} />}
            <Text style={s.sidebarCompany}>{company}</Text>
            {companyProfile?.cui && <Text style={s.sidebarDetail}>CUI: {companyProfile.cui}</Text>}
            {companyProfile?.address && <Text style={s.sidebarDetail}>{companyProfile.address}</Text>}
            {companyProfile?.bankAccount && <Text style={s.sidebarDetail}>IBAN: {companyProfile.bankAccount}</Text>}
            <View style={s.sidebarDivider} />
            <Text style={s.sidebarLabel}>{L.client}</Text>
            <Text style={s.sidebarValue}>{clientName}{clientCompany ? `\n${clientCompany}` : ''}</Text>
            {clientEmail && <><Text style={s.sidebarLabel}>{L.emailUpper}</Text><Text style={s.sidebarValue}>{clientEmail}</Text></>}
            {validUntil && <><Text style={s.sidebarLabel}>{L.validUntilUpper}</Text><Text style={s.sidebarValue}>{validUntil}</Text></>}
            <View style={s.sidebarDivider} />
            <Text style={s.sidebarLabel}>{L.dateUpper}</Text>
            <Text style={s.sidebarValue}>{today}</Text>
          </View>
          <View style={s.main}>
            <Text style={s.offerNum}>#{offerNumber}</Text>
            <Text style={s.offerSub}>{L.priceOffer}</Text>
            {offerTitle ? <Text style={s.title}>{offerTitle}</Text> : null}
            <View style={s.thRow}>
              <Text style={[s.col1, s.thText]}>{L.description}</Text>
              <Text style={[s.col2, s.thText]}>{L.qty}</Text>
              <Text style={[s.col3, s.thText]}>{L.unit}</Text>
              <Text style={[s.col4, s.thText]}>{L.unitPrice}</Text>
              <Text style={[s.col5, s.thText]}>{L.total}</Text>
            </View>
            {items.map((item, i) => (
              <View key={item.id} style={[s.tdRow, i % 2 === 1 ? s.tdAlt : {}]}>
                <Text style={[s.col1, s.tdText]}>{item.description}</Text>
                <Text style={[s.col2, s.tdText]}>{item.quantity}</Text>
                <Text style={[s.col3, s.tdText]}>{item.unit}</Text>
                <Text style={[s.col4, s.tdText]}>{fmt(item.unitPrice)}</Text>
                <Text style={[s.col5, s.tdBold]}>{fmt(item.quantity * item.unitPrice)}</Text>
              </View>
            ))}
            <View style={s.summaryWrap}>
              <View style={s.sumRow}><Text style={s.sumLabel}>{L.subtotal}:</Text><Text style={s.sumVal}>{fmt(subtotal)}</Text></View>
              {discount > 0 && <View style={s.sumRow}><Text style={s.sumLabel}>{L.discount}:</Text><Text style={[s.sumVal, { color: '#DC2626' }]}>-{fmt(discount)}</Text></View>}
              <View style={s.sumRow}><Text style={s.sumLabel}>{L.vat} ({vatRate}%):</Text><Text style={s.sumVal}>{fmt(vat)}</Text></View>
              <View style={s.totalBar}>
                <Text style={s.totalLabel}>{L.grandTotal}</Text>
                <Text style={s.totalVal}>{fmt(total)}</Text>
              </View>
            </View>
            {notes && <View style={s.notes}><Text style={s.notesTitle}>{L.notes}:</Text><Text style={s.notesText}>{notes}</Text></View>}
          </View>
        </Page>
      </Document>
    );
  }

  // ── TEMPLATE: CORPORATE ───────────────────────────────────────────────────
  // Classic full-width header. Two-column client/company info block. Thick top border accent.
  if (templateId === 'corporate') {
    const s = StyleSheet.create({
      page: { padding: 0, fontSize: 9, fontFamily: 'Inter', backgroundColor: P.bg },
      topBar: { height: 6, backgroundColor: P.accent },
      header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start', paddingHorizontal: 40, paddingTop: 28, paddingBottom: 20, borderBottomWidth: 1, borderBottomColor: '#E2E8F0' },
      logo: { width: 70, height: 70, objectFit: 'contain', marginRight: 16 },
      companyBlock: { flex: 1, flexDirection: 'row', alignItems: 'flex-start' },
      companyName: { fontSize: 16, fontWeight: 'bold', color: P.primary, marginBottom: 3 },
      companyDetail: { fontSize: 8, color: P.muted, marginBottom: 2 },
      offerBlock: { alignItems: 'flex-end' },
      offerLabel: { fontSize: 9, color: P.muted, letterSpacing: 1, marginBottom: 3 },
      offerNum: { fontSize: 20, fontWeight: 'bold', color: P.primary, marginBottom: 3 },
      offerDate: { fontSize: 8, color: P.muted },
      body: { paddingHorizontal: 40, paddingTop: 20 },
      infoRow: { flexDirection: 'row', gap: 0, marginBottom: 20 },
      infoBox: { flex: 1, padding: 14, borderRadius: 4 },
      infoBoxFrom: { backgroundColor: P.bodyBg, marginRight: 10 },
      infoBoxTo: { backgroundColor: P.primary },
      infoLabel: { fontSize: 7, fontWeight: 'bold', letterSpacing: 1, marginBottom: 6, color: P.muted },
      infoLabelWhite: { fontSize: 7, fontWeight: 'bold', letterSpacing: 1, marginBottom: 6, color: 'rgba(255,255,255,0.7)' },
      infoName: { fontSize: 11, fontWeight: 'bold', color: P.text, marginBottom: 2 },
      infoNameWhite: { fontSize: 11, fontWeight: 'bold', color: '#FFFFFF', marginBottom: 2 },
      infoDetail: { fontSize: 8, color: P.muted, marginBottom: 1 },
      infoDetailWhite: { fontSize: 8, color: 'rgba(255,255,255,0.75)', marginBottom: 1 },
      titleText: { fontSize: 18, fontWeight: 'bold', color: P.text, marginBottom: 16 },
      thRow: { flexDirection: 'row', backgroundColor: P.primary, paddingVertical: 9, paddingHorizontal: 10 },
      thText: { fontSize: 8, fontWeight: 'bold', color: P.accent },
      tdRow: { flexDirection: 'row', paddingVertical: 8, paddingHorizontal: 10, borderBottomWidth: 1, borderBottomColor: '#F1F5F9' },
      tdAlt: { backgroundColor: P.bodyBg },
      tdText: { fontSize: 8.5, color: P.text },
      tdBold: { fontSize: 8.5, fontWeight: 'bold', color: P.primary },
      col1: { width: '45%' }, col2: { width: '12%', textAlign: 'right' },
      col3: { width: '10%', textAlign: 'center' }, col4: { width: '16%', textAlign: 'right' }, col5: { width: '17%', textAlign: 'right' },
      summaryWrap: { marginTop: 10, alignSelf: 'flex-end', width: '42%' },
      sumRow: { flexDirection: 'row', justifyContent: 'space-between', paddingVertical: 5, paddingHorizontal: 8, borderBottomWidth: 1, borderBottomColor: '#F1F5F9' },
      sumLabel: { fontSize: 9, color: P.muted },
      sumVal: { fontSize: 9, fontWeight: 'bold', color: P.text },
      totalBar: { flexDirection: 'row', justifyContent: 'space-between', backgroundColor: P.primary, padding: 10, marginTop: 4 },
      totalLabel: { fontSize: 11, fontWeight: 'bold', color: '#FFFFFF' },
      totalVal: { fontSize: 13, fontWeight: 'bold', color: P.accent },
      notes: { marginTop: 14, padding: 12, borderLeftWidth: 3, borderLeftColor: P.accent, backgroundColor: P.bodyBg },
      notesTitle: { fontSize: 9, fontWeight: 'bold', color: P.text, marginBottom: 4 },
      notesText: { fontSize: 8, color: P.muted, lineHeight: 1.5 },
      footer: { position: 'absolute', bottom: 0, left: 0, right: 0, height: 5, backgroundColor: P.primary },
      watermark: { position: 'absolute', top: '40%', left: '25%', transform: 'rotate(-45deg)', fontSize: 55, color: '#CBD5E1', opacity: 0.25 },
    });
    return (
      <Document>
        <Page size="A4" style={s.page}>
          {showWatermark && <Text style={s.watermark}>FREE VERSION</Text>}
          <View style={s.topBar} />
          <View style={s.header}>
            <View style={s.companyBlock}>
              {companyProfile?.logoUrl && <Image src={companyProfile.logoUrl} style={s.logo} />}
              <View>
                <Text style={s.companyName}>{company}</Text>
                {companyProfile?.cui && <Text style={s.companyDetail}>CUI: {companyProfile.cui}</Text>}
                {companyProfile?.address && <Text style={s.companyDetail}>{companyProfile.address}</Text>}
                {companyProfile?.bankAccount && <Text style={s.companyDetail}>IBAN: {companyProfile.bankAccount}</Text>}
              </View>
            </View>
            <View style={s.offerBlock}>
              <Text style={s.offerLabel}>{L.offerLabel}</Text>
              <Text style={s.offerNum}>#{offerNumber}</Text>
              <Text style={s.offerDate}>{L.date}: {today}</Text>
              {validUntil && <Text style={s.offerDate}>{L.validUntil}: {validUntil}</Text>}
            </View>
          </View>
          <View style={s.body}>
            {offerTitle ? <Text style={s.titleText}>{offerTitle}</Text> : null}
            <View style={s.infoRow}>
              <View style={[s.infoBox, s.infoBoxFrom]}>
                <Text style={s.infoLabel}>{L.from}</Text>
                <Text style={s.infoName}>{company}</Text>
                {companyProfile?.cui && <Text style={s.infoDetail}>CUI: {companyProfile.cui}</Text>}
              </View>
              <View style={[s.infoBox, s.infoBoxTo]}>
                <Text style={s.infoLabelWhite}>{L.toUpper}</Text>
                <Text style={s.infoNameWhite}>{clientName}</Text>
                {clientCompany && <Text style={s.infoDetailWhite}>{clientCompany}</Text>}
                {clientEmail && <Text style={s.infoDetailWhite}>{clientEmail}</Text>}
                {clientAddress && <Text style={s.infoDetailWhite}>{clientAddress}</Text>}
              </View>
            </View>
            <View style={s.thRow}>
              <Text style={[s.col1, s.thText]}>{L.description}</Text>
              <Text style={[s.col2, s.thText]}>{L.qty}</Text>
              <Text style={[s.col3, s.thText]}>{L.unit}</Text>
              <Text style={[s.col4, s.thText]}>{L.unitPrice}</Text>
              <Text style={[s.col5, s.thText]}>{L.total}</Text>
            </View>
            {items.map((item, i) => (
              <View key={item.id} style={[s.tdRow, i % 2 === 1 ? s.tdAlt : {}]}>
                <Text style={[s.col1, s.tdText]}>{item.description}</Text>
                <Text style={[s.col2, s.tdText]}>{item.quantity}</Text>
                <Text style={[s.col3, s.tdText]}>{item.unit}</Text>
                <Text style={[s.col4, s.tdText]}>{fmt(item.unitPrice)}</Text>
                <Text style={[s.col5, s.tdBold]}>{fmt(item.quantity * item.unitPrice)}</Text>
              </View>
            ))}
            <View style={s.summaryWrap}>
              <View style={s.sumRow}><Text style={s.sumLabel}>{L.subtotal}:</Text><Text style={s.sumVal}>{fmt(subtotal)}</Text></View>
              {discount > 0 && <View style={s.sumRow}><Text style={s.sumLabel}>{L.discount}:</Text><Text style={[s.sumVal, { color: '#DC2626' }]}>-{fmt(discount)}</Text></View>}
              <View style={s.sumRow}><Text style={s.sumLabel}>{L.vat} ({vatRate}%):</Text><Text style={s.sumVal}>{fmt(vat)}</Text></View>
              <View style={s.totalBar}><Text style={s.totalLabel}>{L.grandTotal}:</Text><Text style={s.totalVal}>{fmt(total)}</Text></View>
            </View>
            {notes && <View style={s.notes}><Text style={s.notesTitle}>{L.notes}:</Text><Text style={s.notesText}>{notes}</Text></View>}
          </View>
          <View style={s.footer} />
        </Page>
      </Document>
    );
  }

  // ── TEMPLATE: MODERN ─────────────────────────────────────────────────────
  // Full-bleed colored header band. Items in borderless clean table. Big total card bottom-right.
  if (templateId === 'modern') {
    const s = StyleSheet.create({
      page: { padding: 0, fontSize: 9, fontFamily: 'Inter', backgroundColor: P.bg },
      heroBand: { backgroundColor: P.primary, padding: 36, paddingBottom: 28 },
      heroTop: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 20 },
      logo: { width: 55, height: 55, objectFit: 'contain', borderRadius: 4 },
      heroCompany: { fontSize: 11, color: 'rgba(255,255,255,0.7)', marginBottom: 2 },
      heroNum: { fontSize: 11, color: P.accent, fontWeight: 'bold' },
      heroDate: { fontSize: 8, color: 'rgba(255,255,255,0.6)', marginTop: 2 },
      heroTitle: { fontSize: 24, fontWeight: 'bold', color: '#FFFFFF', marginBottom: 6 },
      heroSub: { fontSize: 9, color: 'rgba(255,255,255,0.6)' },
      body: { padding: 32 },
      clientRow: { flexDirection: 'row', marginBottom: 24, gap: 0 },
      clientChip: { borderLeftWidth: 3, borderLeftColor: P.accent, paddingLeft: 12, flex: 1 },
      clientLabel: { fontSize: 7, color: P.muted, fontWeight: 'bold', letterSpacing: 1, marginBottom: 4 },
      clientName: { fontSize: 12, fontWeight: 'bold', color: P.text, marginBottom: 2 },
      clientDetail: { fontSize: 8, color: P.muted, marginBottom: 1 },
      validChip: { alignItems: 'flex-end', justifyContent: 'center' },
      validLabel: { fontSize: 7, color: P.muted, letterSpacing: 1 },
      validDate: { fontSize: 12, fontWeight: 'bold', color: P.primary },
      thRow: { flexDirection: 'row', borderBottomWidth: 2, borderBottomColor: P.accent, paddingBottom: 7, marginBottom: 2 },
      thText: { fontSize: 8, fontWeight: 'bold', color: P.primary },
      tdRow: { flexDirection: 'row', paddingVertical: 9, borderBottomWidth: 1, borderBottomColor: '#F1F5F9' },
      tdText: { fontSize: 8.5, color: P.text },
      tdAccent: { fontSize: 8.5, fontWeight: 'bold', color: P.accent },
      col1: { width: '45%' }, col2: { width: '12%', textAlign: 'right' },
      col3: { width: '10%', textAlign: 'center' }, col4: { width: '16%', textAlign: 'right' }, col5: { width: '17%', textAlign: 'right' },
      bottomRow: { flexDirection: 'row', justifyContent: 'space-between', marginTop: 16, alignItems: 'flex-end' },
      notesBox: { flex: 1, marginRight: 24, padding: 12, backgroundColor: P.bodyBg, borderRadius: 6 },
      notesTitle: { fontSize: 9, fontWeight: 'bold', color: P.text, marginBottom: 4 },
      notesText: { fontSize: 8, color: P.muted, lineHeight: 1.5 },
      totalCard: { width: 160, backgroundColor: P.primary, borderRadius: 10, padding: 16 },
      sumLine: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 4 },
      sumLabel: { fontSize: 8, color: 'rgba(255,255,255,0.65)' },
      sumVal: { fontSize: 8, color: '#FFFFFF', fontWeight: 'bold' },
      totalDivider: { height: 1, backgroundColor: 'rgba(255,255,255,0.2)', marginVertical: 8 },
      totalLabel: { fontSize: 10, color: 'rgba(255,255,255,0.8)', marginBottom: 2 },
      totalVal: { fontSize: 20, fontWeight: 'bold', color: P.accent },
      watermark: { position: 'absolute', top: '40%', left: '25%', transform: 'rotate(-45deg)', fontSize: 55, color: '#CBD5E1', opacity: 0.25 },
    });
    return (
      <Document>
        <Page size="A4" style={s.page}>
          {showWatermark && <Text style={s.watermark}>FREE VERSION</Text>}
          <View style={s.heroBand}>
            <View style={s.heroTop}>
              <View>
                {companyProfile?.logoUrl && <Image src={companyProfile.logoUrl} style={s.logo} />}
                <Text style={s.heroCompany}>{company}</Text>
              </View>
              <View style={{ alignItems: 'flex-end' }}>
                <Text style={s.heroNum}>#{offerNumber}</Text>
                <Text style={s.heroDate}>{today}</Text>
              </View>
            </View>
            <Text style={s.heroTitle}>{offerTitle || L.defaultTitle}</Text>
            {validUntil && <Text style={s.heroSub}>{L.validUntilFull} {validUntil}</Text>}
          </View>
          <View style={s.body}>
            <View style={s.clientRow}>
              <View style={s.clientChip}>
                <Text style={s.clientLabel}>{L.client}</Text>
                <Text style={s.clientName}>{clientName}</Text>
                {clientCompany && <Text style={s.clientDetail}>{clientCompany}</Text>}
                {clientEmail && <Text style={s.clientDetail}>{clientEmail}</Text>}
                {clientAddress && <Text style={s.clientDetail}>{clientAddress}</Text>}
              </View>
              {validUntil && <View style={s.validChip}><Text style={s.validLabel}>{L.validUntilUpper}</Text><Text style={s.validDate}>{validUntil}</Text></View>}
            </View>
            <View style={s.thRow}>
              <Text style={[s.col1, s.thText]}>{L.description}</Text>
              <Text style={[s.col2, s.thText]}>{L.qty}</Text>
              <Text style={[s.col3, s.thText]}>{L.unit}</Text>
              <Text style={[s.col4, s.thText]}>{L.unitPrice}</Text>
              <Text style={[s.col5, s.thText]}>{L.total}</Text>
            </View>
            {items.map((item, i) => (
              <View key={item.id} style={s.tdRow}>
                <Text style={[s.col1, s.tdText]}>{item.description}</Text>
                <Text style={[s.col2, s.tdText]}>{item.quantity}</Text>
                <Text style={[s.col3, s.tdText]}>{item.unit}</Text>
                <Text style={[s.col4, s.tdText]}>{fmt(item.unitPrice)}</Text>
                <Text style={[s.col5, s.tdAccent]}>{fmt(item.quantity * item.unitPrice)}</Text>
              </View>
            ))}
            <View style={s.bottomRow}>
              <View style={s.notesBox}>
                {notes ? <><Text style={s.notesTitle}>{L.notes}:</Text><Text style={s.notesText}>{notes}</Text></> : <Text style={s.notesText}>{L.thankYou}</Text>}
              </View>
              <View style={s.totalCard}>
                <View style={s.sumLine}><Text style={s.sumLabel}>{L.subtotal}:</Text><Text style={s.sumVal}>{fmt(subtotal)}</Text></View>
                {discount > 0 && <View style={s.sumLine}><Text style={s.sumLabel}>{L.discount}:</Text><Text style={[s.sumVal, { color: '#FCA5A5' }]}>-{fmt(discount)}</Text></View>}
                <View style={s.sumLine}><Text style={s.sumLabel}>{L.vat} {vatRate}%:</Text><Text style={s.sumVal}>{fmt(vat)}</Text></View>
                <View style={s.totalDivider} />
                <Text style={s.totalLabel}>{L.grandTotal}</Text>
                <Text style={s.totalVal}>{fmt(total)}</Text>
              </View>
            </View>
          </View>
        </Page>
      </Document>
    );
  }

  // ── TEMPLATE: COMPACT ────────────────────────────────────────────────────
  // Dense, minimal padding. Header is a thin top row. Good for 10+ items.
  if (templateId === 'compact') {
    const s = StyleSheet.create({
      page: { padding: 28, fontSize: 8.5, fontFamily: 'Inter', backgroundColor: P.bg },
      headerStrip: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingBottom: 10, marginBottom: 10, borderBottomWidth: 2, borderBottomColor: P.primary },
      logo: { width: 40, height: 40, objectFit: 'contain', marginRight: 8 },
      companyLeft: { flexDirection: 'row', alignItems: 'center', flex: 1 },
      companyName: { fontSize: 13, fontWeight: 'bold', color: P.primary },
      companyDetail: { fontSize: 7, color: P.muted },
      offerRight: { alignItems: 'flex-end' },
      offerNum: { fontSize: 14, fontWeight: 'bold', color: P.primary },
      offerDate: { fontSize: 7, color: P.muted },
      infoStrip: { flexDirection: 'row', backgroundColor: P.bodyBg, padding: 8, borderRadius: 3, marginBottom: 12 },
      infoBlock: { flex: 1 },
      infoLabel: { fontSize: 6.5, color: P.accent, fontWeight: 'bold', letterSpacing: 0.5, marginBottom: 2 },
      infoVal: { fontSize: 8, color: P.text },
      thRow: { flexDirection: 'row', backgroundColor: P.primary, paddingVertical: 5, paddingHorizontal: 6 },
      thText: { fontSize: 7.5, fontWeight: 'bold', color: '#FFFFFF' },
      tdRow: { flexDirection: 'row', paddingVertical: 5, paddingHorizontal: 6, borderBottomWidth: 1, borderBottomColor: '#F1F5F9' },
      tdAlt: { backgroundColor: P.bodyBg },
      tdText: { fontSize: 8, color: P.text },
      tdBold: { fontSize: 8, fontWeight: 'bold', color: P.primary },
      col1: { width: '45%' }, col2: { width: '12%', textAlign: 'right' },
      col3: { width: '10%', textAlign: 'center' }, col4: { width: '16%', textAlign: 'right' }, col5: { width: '17%', textAlign: 'right' },
      footer: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: 10, paddingTop: 8, borderTopWidth: 1, borderTopColor: '#E2E8F0' },
      summaryRight: { alignItems: 'flex-end' },
      sumRow: { flexDirection: 'row', gap: 16, justifyContent: 'flex-end', marginBottom: 3 },
      sumLabel: { fontSize: 8, color: P.muted, width: 80, textAlign: 'right' },
      sumVal: { fontSize: 8, fontWeight: 'bold', color: P.text, width: 70, textAlign: 'right' },
      totalBadge: { flexDirection: 'row', backgroundColor: P.primary, paddingVertical: 6, paddingHorizontal: 12, borderRadius: 4, marginTop: 4, justifyContent: 'space-between', minWidth: 180 },
      totalLabel: { fontSize: 9, fontWeight: 'bold', color: '#FFFFFF' },
      totalVal: { fontSize: 11, fontWeight: 'bold', color: P.accent },
      notes: { flex: 1, marginRight: 20, fontSize: 7.5, color: P.muted, lineHeight: 1.4 },
      watermark: { position: 'absolute', top: '40%', left: '25%', transform: 'rotate(-45deg)', fontSize: 55, color: '#CBD5E1', opacity: 0.25 },
    });
    return (
      <Document>
        <Page size="A4" style={s.page}>
          {showWatermark && <Text style={s.watermark}>FREE VERSION</Text>}
          <View style={s.headerStrip}>
            <View style={s.companyLeft}>
              {companyProfile?.logoUrl && <Image src={companyProfile.logoUrl} style={s.logo} />}
              <View>
                <Text style={s.companyName}>{company}</Text>
                {companyProfile?.cui && <Text style={s.companyDetail}>CUI: {companyProfile.cui}</Text>}
                {companyProfile?.address && <Text style={s.companyDetail}>{companyProfile.address}</Text>}
              </View>
            </View>
            <View style={s.offerRight}>
              <Text style={s.offerNum}>#{offerNumber}</Text>
              <Text style={s.offerDate}>{today}{validUntil ? ` · ${L.validShort} ${validUntil}` : ''}</Text>
            </View>
          </View>
          <View style={s.infoStrip}>
            <View style={s.infoBlock}><Text style={s.infoLabel}>{L.forUpper}</Text><Text style={s.infoVal}>{clientName}{clientCompany ? ` · ${clientCompany}` : ''}</Text><Text style={s.infoVal}>{clientEmail}{clientAddress ? ` · ${clientAddress}` : ''}</Text></View>
            <View style={s.infoBlock}><Text style={s.infoLabel}>{L.titleLabel}</Text><Text style={s.infoVal}>{offerTitle || L.defaultTitle}</Text></View>
          </View>
          <View style={s.thRow}>
            <Text style={[s.col1, s.thText]}>{L.description}</Text>
            <Text style={[s.col2, s.thText]}>{L.qty}</Text>
            <Text style={[s.col3, s.thText]}>{L.unit}</Text>
            <Text style={[s.col4, s.thText]}>{L.unitPrice}</Text>
            <Text style={[s.col5, s.thText]}>{L.total}</Text>
          </View>
          {items.map((item, i) => (
            <View key={item.id} style={[s.tdRow, i % 2 === 1 ? s.tdAlt : {}]}>
              <Text style={[s.col1, s.tdText]}>{item.description}</Text>
              <Text style={[s.col2, s.tdText]}>{item.quantity}</Text>
              <Text style={[s.col3, s.tdText]}>{item.unit}</Text>
              <Text style={[s.col4, s.tdText]}>{fmt(item.unitPrice)}</Text>
              <Text style={[s.col5, s.tdBold]}>{fmt(item.quantity * item.unitPrice)}</Text>
            </View>
          ))}
          <View style={s.footer}>
            <Text style={s.notes}>{notes || `${L.footer} · ${today}`}</Text>
            <View style={s.summaryRight}>
              <View style={s.sumRow}><Text style={s.sumLabel}>{L.subtotal}:</Text><Text style={s.sumVal}>{fmt(subtotal)}</Text></View>
              {discount > 0 && <View style={s.sumRow}><Text style={s.sumLabel}>{L.discount}:</Text><Text style={[s.sumVal, { color: '#DC2626' }]}>-{fmt(discount)}</Text></View>}
              <View style={s.sumRow}><Text style={s.sumLabel}>{L.vat} ({vatRate}%):</Text><Text style={s.sumVal}>{fmt(vat)}</Text></View>
              <View style={s.totalBadge}><Text style={s.totalLabel}>{L.grandTotal}:</Text><Text style={s.totalVal}>{fmt(total)}</Text></View>
            </View>
          </View>
        </Page>
      </Document>
    );
  }

  // ── TEMPLATE: CREATIVE ───────────────────────────────────────────────────
  // Rounded accent box top-right. Client info as floating card with left border. Numbered row badges.
  const s = StyleSheet.create({
    page: { padding: 36, fontSize: 9, fontFamily: 'Inter', backgroundColor: P.bg },
    topSection: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 28 },
    logoBlock: { flexDirection: 'row', alignItems: 'center', gap: 0 },
    logo: { width: 52, height: 52, objectFit: 'contain', marginRight: 10 },
    companyName: { fontSize: 14, fontWeight: 'bold', color: P.text, marginBottom: 2 },
    companyDetail: { fontSize: 7.5, color: P.muted },
    accentBox: { backgroundColor: P.primary, borderRadius: 10, padding: 14, alignItems: 'flex-end', minWidth: 140 },
    accentLabel: { fontSize: 7, color: 'rgba(255,255,255,0.6)', letterSpacing: 1, marginBottom: 3 },
    accentNum: { fontSize: 18, fontWeight: 'bold', color: '#FFFFFF', marginBottom: 2 },
    accentDate: { fontSize: 7.5, color: P.accent },
    titleSection: { marginBottom: 20 },
    titleText: { fontSize: 20, fontWeight: 'bold', color: P.primary, marginBottom: 4 },
    titleValid: { fontSize: 8.5, color: P.muted },
    clientCard: { flexDirection: 'row', backgroundColor: P.bodyBg, borderRadius: 8, padding: 14, marginBottom: 20, borderLeftWidth: 4, borderLeftColor: P.accent },
    clientLabel: { fontSize: 7, fontWeight: 'bold', color: P.accent, letterSpacing: 1, marginBottom: 5 },
    clientName: { fontSize: 12, fontWeight: 'bold', color: P.text, marginBottom: 2 },
    clientDetail: { fontSize: 8, color: P.muted, marginBottom: 1 },
    thRow: { flexDirection: 'row', borderBottomWidth: 2, borderBottomColor: P.accent, paddingBottom: 7, marginBottom: 2 },
    thText: { fontSize: 8, fontWeight: 'bold', color: P.primary },
    tdRow: { flexDirection: 'row', paddingVertical: 9, alignItems: 'center', borderBottomWidth: 1, borderBottomColor: '#F8F8F8' },
    rowBadge: { width: 16, height: 16, borderRadius: 8, backgroundColor: P.accent, alignItems: 'center', justifyContent: 'center', marginRight: 6 },
    rowBadgeText: { fontSize: 6.5, color: '#FFFFFF', fontWeight: 'bold' },
    tdText: { fontSize: 8.5, color: P.text },
    tdBold: { fontSize: 9, fontWeight: 'bold', color: P.primary },
    col1: { width: '43%', flexDirection: 'row', alignItems: 'center' },
    col1text: { flex: 1 },
    col2: { width: '12%', textAlign: 'right' },
    col3: { width: '10%', textAlign: 'center' },
    col4: { width: '16%', textAlign: 'right' },
    col5: { width: '19%', textAlign: 'right' },
    summarySection: { flexDirection: 'row', justifyContent: 'flex-end', marginTop: 14 },
    summaryCard: { width: '46%', borderRadius: 10, overflow: 'hidden' },
    sumRow: { flexDirection: 'row', justifyContent: 'space-between', paddingVertical: 6, paddingHorizontal: 14, backgroundColor: P.bodyBg },
    sumLabel: { fontSize: 9, color: P.muted },
    sumVal: { fontSize: 9, fontWeight: 'bold', color: P.text },
    totalRow: { flexDirection: 'row', justifyContent: 'space-between', paddingVertical: 10, paddingHorizontal: 14, backgroundColor: P.primary },
    totalLabel: { fontSize: 11, fontWeight: 'bold', color: '#FFFFFF' },
    totalVal: { fontSize: 14, fontWeight: 'bold', color: P.accent },
    notesSection: { marginTop: 14, padding: 12, backgroundColor: P.bodyBg, borderRadius: 8 },
    notesTitle: { fontSize: 9, fontWeight: 'bold', color: P.text, marginBottom: 4 },
    notesText: { fontSize: 8, color: P.muted, lineHeight: 1.5 },
    footerText: { position: 'absolute', bottom: 20, left: 36, right: 36, textAlign: 'center', fontSize: 7.5, color: P.muted },
    watermark: { position: 'absolute', top: '40%', left: '25%', transform: 'rotate(-45deg)', fontSize: 55, color: '#CBD5E1', opacity: 0.25 },
  });
  return (
    <Document>
      <Page size="A4" style={s.page}>
        {showWatermark && <Text style={s.watermark}>FREE VERSION</Text>}
        <View style={s.topSection}>
          <View style={s.logoBlock}>
            {companyProfile?.logoUrl && <Image src={companyProfile.logoUrl} style={s.logo} />}
            <View>
              <Text style={s.companyName}>{company}</Text>
              {companyProfile?.cui && <Text style={s.companyDetail}>CUI: {companyProfile.cui}</Text>}
              {companyProfile?.address && <Text style={s.companyDetail}>{companyProfile.address}</Text>}
              {companyProfile?.bankAccount && <Text style={s.companyDetail}>IBAN: {companyProfile.bankAccount}</Text>}
            </View>
          </View>
          <View style={s.accentBox}>
            <Text style={s.accentLabel}>{L.offerShort}</Text>
            <Text style={s.accentNum}>#{offerNumber}</Text>
            <Text style={s.accentDate}>{today}</Text>
          </View>
        </View>
        {offerTitle ? <View style={s.titleSection}><Text style={s.titleText}>{offerTitle}</Text>{validUntil && <Text style={s.titleValid}>{L.validUntilFull} {validUntil}</Text>}</View> : null}
        <View style={s.clientCard}>
          <View>
            <Text style={s.clientLabel}>{L.forUpper}</Text>
            <Text style={s.clientName}>{clientName}</Text>
            {clientCompany && <Text style={s.clientDetail}>{clientCompany}</Text>}
            {clientEmail && <Text style={s.clientDetail}>{clientEmail}</Text>}
            {clientAddress && <Text style={s.clientDetail}>{clientAddress}</Text>}
          </View>
        </View>
        <View style={s.thRow}>
          <Text style={[s.col1, s.thText]}>  {L.description}</Text>
          <Text style={[s.col2, s.thText]}>{L.qty}</Text>
          <Text style={[s.col3, s.thText]}>{L.unit}</Text>
          <Text style={[s.col4, s.thText]}>{L.unitPrice}</Text>
          <Text style={[s.col5, s.thText]}>{L.total}</Text>
        </View>
        {items.map((item, i) => (
          <View key={item.id} style={s.tdRow}>
            <View style={s.col1}>
              <View style={s.rowBadge}><Text style={s.rowBadgeText}>{i + 1}</Text></View>
              <Text style={[s.col1text, s.tdText]}>{item.description}</Text>
            </View>
            <Text style={[s.col2, s.tdText]}>{item.quantity}</Text>
            <Text style={[s.col3, s.tdText]}>{item.unit}</Text>
            <Text style={[s.col4, s.tdText]}>{fmt(item.unitPrice)}</Text>
            <Text style={[s.col5, s.tdBold]}>{fmt(item.quantity * item.unitPrice)}</Text>
          </View>
        ))}
        <View style={s.summarySection}>
          <View style={s.summaryCard}>
            <View style={s.sumRow}><Text style={s.sumLabel}>{L.subtotal}:</Text><Text style={s.sumVal}>{fmt(subtotal)}</Text></View>
            {discount > 0 && <View style={s.sumRow}><Text style={s.sumLabel}>{L.discount}:</Text><Text style={[s.sumVal, { color: '#DC2626' }]}>-{fmt(discount)}</Text></View>}
            <View style={s.sumRow}><Text style={s.sumLabel}>{L.vat} ({vatRate}%):</Text><Text style={s.sumVal}>{fmt(vat)}</Text></View>
            <View style={s.totalRow}><Text style={s.totalLabel}>{L.grandTotal}:</Text><Text style={s.totalVal}>{fmt(total)}</Text></View>
          </View>
        </View>
        {notes && <View style={s.notesSection}><Text style={s.notesTitle}>{L.notes}:</Text><Text style={s.notesText}>{notes}</Text></View>}
        <Text style={s.footerText}>{L.footer} · {today}</Text>
      </Page>
    </Document>
  );
};

export default OfferPDF;