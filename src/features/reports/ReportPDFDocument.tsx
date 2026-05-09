import { Document, Page, Text, View, StyleSheet } from '@react-pdf/renderer'
import type { MonthlyReport, InsightItem, CategoryBreakdown } from './types'

const styles = StyleSheet.create({
  page: { padding: 40, fontFamily: 'Helvetica' },
  title: { fontSize: 20, marginBottom: 4 },
  subtitle: { fontSize: 12, color: '#666', marginBottom: 20 },
  section: { marginBottom: 16 },
  sectionTitle: { fontSize: 14, fontFamily: 'Helvetica-Bold', marginBottom: 8 },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 4,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  label: { fontSize: 11, color: '#444' },
  value: { fontSize: 11, fontFamily: 'Helvetica-Bold' },
  insight: { fontSize: 10, padding: 6, marginBottom: 4, backgroundColor: '#f9fafb' },
})

const fmt = (n: number) => `₹${n.toLocaleString('en-IN')}`

type Props = {
  report: MonthlyReport
  breakdown: CategoryBreakdown[]
  insights: InsightItem[]
}

export const ReportPDFDocument = ({ report, breakdown, insights }: Props) => (
  <Document>
    <Page size="A4" style={styles.page}>
      <Text style={styles.title}>Finance Report</Text>
      <Text style={styles.subtitle}>
        {`${report.year}-${String(report.month).padStart(2, '0')}`}
      </Text>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Summary</Text>
        {[
          ['Total Income', fmt(report.total_income)],
          ['Total Expenses', fmt(report.total_expenses)],
          ['Total Invested', fmt(report.total_invested)],
          ['Savings Rate', `${report.savings_rate.toFixed(1)}%`],
        ].map(([label, value]) => (
          <View key={label} style={styles.row}>
            <Text style={styles.label}>{label}</Text>
            <Text style={styles.value}>{value}</Text>
          </View>
        ))}
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Category Breakdown</Text>
        {breakdown.map((c) => (
          <View key={c.category} style={styles.row}>
            <Text style={styles.label}>{c.category}</Text>
            <Text style={styles.value}>{fmt(c.amount)} ({c.percentage}%)</Text>
          </View>
        ))}
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Insights</Text>
        {insights.map((ins, idx) => (
          <Text key={idx} style={styles.insight}>
            [{ins.severity.toUpperCase()}] {ins.message}
          </Text>
        ))}
      </View>
    </Page>
  </Document>
)
