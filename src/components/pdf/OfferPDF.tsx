import {
  Document,
  Page,
  Text,
  View,
  StyleSheet,
  Image,
  Font,
} from "@react-pdf/renderer";

// Register font
Font.register({
  family: "Inter",
  fonts: [
    { src: "https://fonts.gstatic.com/s/inter/v13/UcCO3FwrK3iLTeHuS_fvQtMwCp50KnMw2boKoduKmMEVuLyfAZ9hjp-Ek-_EeA.woff2", fontWeight: 400 },
    { src: "https://fonts.gstatic.com/s/inter/v13/UcCO3FwrK3iLTeHuS_fvQtMwCp50KnMw2boKoduKmMEVuI6fAZ9hjp-Ek-_EeA.woff2", fontWeight: 600 },
    { src: "https://fonts.gstatic.com/s/inter/v13/UcCO3FwrK3iLTeHuS_fvQtMwCp50KnMw2boKoduKmMEVuFuYAZ9hjp-Ek-_EeA.woff2", fontWeight: 700 },
  ],
});

const styles = StyleSheet.create({
  page: {
    padding: 40,
    fontSize: 10,
    fontFamily: "Inter",
    color: "#1a1a2e",
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 30,
    paddingBottom: 20,
    borderBottomWidth: 2,
    borderBottomColor: "#4338ca",
  },
  logo: {
    maxWidth: 120,
    maxHeight: 60,
  },
  companyInfo: {
    textAlign: "right",
  },
  companyName: {
    fontSize: 16,
    fontWeight: 700,
    color: "#4338ca",
    marginBottom: 4,
  },
  companyDetail: {
    fontSize: 9,
    color: "#666",
    marginBottom: 2,
  },
  title: {
    fontSize: 24,
    fontWeight: 700,
    marginBottom: 8,
    color: "#1a1a2e",
  },
  subtitle: {
    fontSize: 11,
    color: "#666",
    marginBottom: 30,
  },
  section: {
    marginBottom: 20,
  },
  sectionTitle: {
    fontSize: 12,
    fontWeight: 600,
    color: "#4338ca",
    marginBottom: 10,
    paddingBottom: 6,
    borderBottomWidth: 1,
    borderBottomColor: "#e5e7eb",
  },
  clientInfo: {
    backgroundColor: "#f8fafc",
    padding: 15,
    borderRadius: 8,
    marginBottom: 20,
  },
  clientName: {
    fontSize: 12,
    fontWeight: 600,
    marginBottom: 4,
  },
  clientDetail: {
    fontSize: 10,
    color: "#666",
    marginBottom: 2,
  },
  table: {
    marginBottom: 20,
  },
  tableHeader: {
    flexDirection: "row",
    backgroundColor: "#4338ca",
    padding: 10,
    borderTopLeftRadius: 6,
    borderTopRightRadius: 6,
  },
  tableHeaderCell: {
    color: "#fff",
    fontWeight: 600,
    fontSize: 9,
  },
  tableRow: {
    flexDirection: "row",
    borderBottomWidth: 1,
    borderBottomColor: "#e5e7eb",
    padding: 10,
  },
  tableRowAlt: {
    backgroundColor: "#f8fafc",
  },
  tableCell: {
    fontSize: 9,
  },
  col1: { width: "40%" },
  col2: { width: "12%", textAlign: "center" },
  col3: { width: "12%", textAlign: "center" },
  col4: { width: "18%", textAlign: "right" },
  col5: { width: "18%", textAlign: "right" },
  totalsSection: {
    marginTop: 20,
    alignItems: "flex-end",
  },
  totalsBox: {
    width: 250,
    backgroundColor: "#f8fafc",
    padding: 15,
    borderRadius: 8,
  },
  totalRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 6,
  },
  totalLabel: {
    fontSize: 10,
    color: "#666",
  },
  totalValue: {
    fontSize: 10,
    fontWeight: 600,
  },
  totalFinal: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingTop: 10,
    marginTop: 6,
    borderTopWidth: 2,
    borderTopColor: "#4338ca",
  },
  totalFinalLabel: {
    fontSize: 14,
    fontWeight: 700,
    color: "#1a1a2e",
  },
  totalFinalValue: {
    fontSize: 14,
    fontWeight: 700,
    color: "#4338ca",
  },
  notes: {
    marginTop: 30,
    padding: 15,
    backgroundColor: "#f8fafc",
    borderRadius: 8,
  },
  notesTitle: {
    fontSize: 10,
    fontWeight: 600,
    marginBottom: 8,
  },
  notesText: {
    fontSize: 9,
    color: "#666",
    lineHeight: 1.5,
  },
  footer: {
    position: "absolute",
    bottom: 30,
    left: 40,
    right: 40,
    textAlign: "center",
    paddingTop: 10,
    borderTopWidth: 1,
    borderTopColor: "#e5e7eb",
  },
  footerText: {
    fontSize: 8,
    color: "#999",
  },
  watermark: {
    fontSize: 8,
    color: "#999",
    marginTop: 4,
  },
});

interface OfferItem {
  id: string;
  description: string;
  quantity: number;
  unit: string;
  unitPrice: number;
}

interface CompanyProfile {
  companyName: string;
  cui?: string;
  registrationNumber?: string;
  address?: string;
  bankAccount?: string;
  bankName?: string;
  currency: string;
  vatRate: string;
  logo?: string | null;
}

interface OfferPDFProps {
  offerTitle: string;
  offerNumber: string;
  validUntil: string;
  currency: string;
  clientName: string;
  clientCompany?: string;
  clientEmail?: string;
  clientAddress?: string;
  items: OfferItem[];
  subtotal: number;
  discount: number;
  discountType: "percent" | "fixed";
  discountValue: number;
  vat: number;
  vatRate: number;
  total: number;
  notes?: string;
  companyProfile: CompanyProfile;
  showWatermark?: boolean;
}

const formatCurrency = (amount: number, currency: string) => {
  return new Intl.NumberFormat("ro-RO", {
    style: "currency",
    currency: currency,
    minimumFractionDigits: 2,
  }).format(amount);
};

const OfferPDF = ({
  offerTitle,
  offerNumber,
  validUntil,
  currency,
  clientName,
  clientCompany,
  clientEmail,
  clientAddress,
  items,
  subtotal,
  discount,
  discountType,
  discountValue,
  vat,
  vatRate,
  total,
  notes,
  companyProfile,
  showWatermark = true,
}: OfferPDFProps) => {
  return (
    <Document>
      <Page size="A4" style={styles.page}>
        {/* Header */}
        <View style={styles.header}>
          <View>
            {companyProfile.logo ? (
              <Image src={companyProfile.logo} style={styles.logo} />
            ) : (
              <Text style={styles.companyName}>{companyProfile.companyName}</Text>
            )}
          </View>
          <View style={styles.companyInfo}>
            {companyProfile.logo && (
              <Text style={styles.companyName}>{companyProfile.companyName}</Text>
            )}
            {companyProfile.cui && (
              <Text style={styles.companyDetail}>CUI: {companyProfile.cui}</Text>
            )}
            {companyProfile.registrationNumber && (
              <Text style={styles.companyDetail}>Reg. Com.: {companyProfile.registrationNumber}</Text>
            )}
            {companyProfile.address && (
              <Text style={styles.companyDetail}>{companyProfile.address}</Text>
            )}
            {companyProfile.bankAccount && (
              <Text style={styles.companyDetail}>IBAN: {companyProfile.bankAccount}</Text>
            )}
            {companyProfile.bankName && (
              <Text style={styles.companyDetail}>Bancă: {companyProfile.bankName}</Text>
            )}
          </View>
        </View>

        {/* Title */}
        <Text style={styles.title}>{offerTitle || "Ofertă de preț"}</Text>
        <Text style={styles.subtitle}>
          Nr. {offerNumber} • Valabilă până la: {validUntil || "Nelimitată"}
        </Text>

        {/* Client Info */}
        <View style={styles.clientInfo}>
          <Text style={styles.sectionTitle}>Client</Text>
          <Text style={styles.clientName}>{clientName || "Nume client"}</Text>
          {clientCompany && <Text style={styles.clientDetail}>{clientCompany}</Text>}
          {clientEmail && <Text style={styles.clientDetail}>{clientEmail}</Text>}
          {clientAddress && <Text style={styles.clientDetail}>{clientAddress}</Text>}
        </View>

        {/* Items Table */}
        <View style={styles.table}>
          <View style={styles.tableHeader}>
            <Text style={[styles.tableHeaderCell, styles.col1]}>Descriere</Text>
            <Text style={[styles.tableHeaderCell, styles.col2]}>Cant.</Text>
            <Text style={[styles.tableHeaderCell, styles.col3]}>Unitate</Text>
            <Text style={[styles.tableHeaderCell, styles.col4]}>Preț unitar</Text>
            <Text style={[styles.tableHeaderCell, styles.col5]}>Subtotal</Text>
          </View>
          {items.map((item, index) => (
            <View
              key={item.id}
              style={[styles.tableRow, index % 2 === 1 && styles.tableRowAlt]}
            >
              <Text style={[styles.tableCell, styles.col1]}>{item.description || "-"}</Text>
              <Text style={[styles.tableCell, styles.col2]}>{item.quantity}</Text>
              <Text style={[styles.tableCell, styles.col3]}>{item.unit}</Text>
              <Text style={[styles.tableCell, styles.col4]}>
                {formatCurrency(item.unitPrice, currency)}
              </Text>
              <Text style={[styles.tableCell, styles.col5]}>
                {formatCurrency(item.quantity * item.unitPrice, currency)}
              </Text>
            </View>
          ))}
        </View>

        {/* Totals */}
        <View style={styles.totalsSection}>
          <View style={styles.totalsBox}>
            <View style={styles.totalRow}>
              <Text style={styles.totalLabel}>Subtotal</Text>
              <Text style={styles.totalValue}>{formatCurrency(subtotal, currency)}</Text>
            </View>
            {discount > 0 && (
              <View style={styles.totalRow}>
                <Text style={styles.totalLabel}>
                  Discount ({discountType === "percent" ? `${discountValue}%` : "fix"})
                </Text>
                <Text style={[styles.totalValue, { color: "#dc2626" }]}>
                  -{formatCurrency(discount, currency)}
                </Text>
              </View>
            )}
            <View style={styles.totalRow}>
              <Text style={styles.totalLabel}>TVA ({vatRate}%)</Text>
              <Text style={styles.totalValue}>{formatCurrency(vat, currency)}</Text>
            </View>
            <View style={styles.totalFinal}>
              <Text style={styles.totalFinalLabel}>TOTAL</Text>
              <Text style={styles.totalFinalValue}>{formatCurrency(total, currency)}</Text>
            </View>
          </View>
        </View>

        {/* Notes */}
        {notes && (
          <View style={styles.notes}>
            <Text style={styles.notesTitle}>Note și termeni</Text>
            <Text style={styles.notesText}>{notes}</Text>
          </View>
        )}

        {/* Footer */}
        <View style={styles.footer}>
          <Text style={styles.footerText}>
            Document generat electronic. Nu necesită semnătură.
          </Text>
          {showWatermark && (
            <Text style={styles.watermark}>Generat cu OfferCraft</Text>
          )}
        </View>
      </Page>
    </Document>
  );
};

export default OfferPDF;
