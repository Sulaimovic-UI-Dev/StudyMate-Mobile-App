import { StyleSheet, Text, View } from "react-native";
import { COLORS } from "../../constants/colors";
import type { Bar } from "./progressUtils";

const MAX_HEIGHT = 150;
const MIN_HEIGHT = 8;

type Props = { bars: Bar[] };

// Simple bar chart. Bar height follows the value; the current slot is the strong blue.
export default function BarChart({ bars }: Props) {
  const max = Math.max(1, ...bars.map((b) => b.value));
  return (
    <View style={styles.row}>
      {bars.map((bar, index) => {
        const height = bar.value === 0 ? MIN_HEIGHT : MIN_HEIGHT + (bar.value / max) * (MAX_HEIGHT - MIN_HEIGHT);
        return (
          <View key={`${bar.label}-${index}`} style={styles.column}>
            <View style={styles.barArea}>
              {bar.value > 0 ? <Text style={styles.count}>{bar.value}</Text> : null}
              <View
                style={[
                  styles.bar,
                  { height },
                  bar.highlight ? styles.barStrong : bar.value === 0 ? styles.barEmpty : styles.barLight,
                ]}
              />
            </View>
            <Text style={[styles.label, bar.highlight && styles.labelStrong]}>{bar.label}</Text>
          </View>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: "row", alignItems: "flex-end", gap: 8 },
  column: { flex: 1, alignItems: "center" },
  barArea: { height: MAX_HEIGHT + 22, justifyContent: "flex-end", alignItems: "center", width: "100%" },
  count: { fontSize: 13, fontWeight: "700", color: COLORS.navy, marginBottom: 4 },
  bar: { width: "70%", maxWidth: 36, borderRadius: 8 },
  barStrong: { backgroundColor: COLORS.blue },
  barLight: { backgroundColor: COLORS.lightBlue },
  barEmpty: { backgroundColor: COLORS.trackBlue },
  label: { marginTop: 8, fontSize: 13, color: COLORS.muted },
  labelStrong: { color: COLORS.navy, fontWeight: "700" },
});
