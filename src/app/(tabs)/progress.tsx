import { useMemo, useState } from "react";
import { ScrollView, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import Header from "../../components/Header";
import ProgressRing from "../../components/ProgressRing";
import { COLORS } from "../../constants/colors";
import { CARD_SHADOW } from "../../constants/theme";
import { useTasks } from "../../context/TaskContext";
import BarChart from "../../features/progress/BarChart";
import PeriodTabs from "../../features/progress/PeriodTabs";
import { buildProgress, type Period } from "../../features/progress/progressUtils";

function LegendRow({ color, label, value }: { color: string; label: string; value: number }) {
  return (
    <View style={styles.legendRow}>
      <View style={[styles.dot, { backgroundColor: color }]} />
      <Text style={styles.legendLabel}>{label}</Text>
      <Text style={styles.legendValue}>{value}</Text>
    </View>
  );
}

// Progress tab: completion ring, Done / Pending / Total and a bar chart.
export default function ProgressScreen() {
  const { tasks } = useTasks();
  const [period, setPeriod] = useState<Period>("week");
  const stats = useMemo(() => buildProgress(tasks, period, new Date()), [tasks, period]);

  return (
    <SafeAreaView style={styles.safe} edges={["top"]}>
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <Header title="Progress" />
        <PeriodTabs value={period} onChange={setPeriod} />

        <View style={styles.card}>
          <ProgressRing percent={stats.percent} size={130} strokeWidth={12} />
          <View style={styles.legend}>
            <LegendRow color={COLORS.blue} label="Done" value={stats.done} />
            <LegendRow color={COLORS.lightBlue} label="Pending" value={stats.pending} />
            <LegendRow color={COLORS.trackBlue} label="Total" value={stats.total} />
          </View>
        </View>

        <Text style={styles.chartTitle}>{stats.chartTitle}</Text>
        <BarChart bars={stats.bars} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: COLORS.bg },
  content: { padding: 20, paddingBottom: 32 },
  card: {
    marginTop: 20,
    flexDirection: "row",
    alignItems: "center",
    gap: 24,
    padding: 20,
    borderRadius: 20,
    backgroundColor: COLORS.card,
    ...CARD_SHADOW,
  },
  legend: { flex: 1, gap: 14 },
  legendRow: { flexDirection: "row", alignItems: "center", gap: 10 },
  dot: { width: 12, height: 12, borderRadius: 6 },
  legendLabel: { flex: 1, fontSize: 16, color: COLORS.navy },
  legendValue: { fontSize: 17, fontWeight: "800", color: COLORS.navy },
  chartTitle: { marginTop: 28, marginBottom: 14, fontSize: 18, fontWeight: "800", color: COLORS.navy },
});
