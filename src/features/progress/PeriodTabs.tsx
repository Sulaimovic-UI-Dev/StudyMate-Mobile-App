import { Pressable, StyleSheet, Text, View } from "react-native";
import { COLORS } from "../../constants/colors";
import type { Period } from "./progressUtils";

const OPTIONS: { key: Period; label: string }[] = [
  { key: "week", label: "Week" },
  { key: "month", label: "Month" },
  { key: "semester", label: "Semester" },
];

type Props = {
  value: Period;
  onChange: (period: Period) => void;
};

// Week / Month / Semester switch on the Progress screen.
export default function PeriodTabs({ value, onChange }: Props) {
  return (
    <View style={styles.wrap}>
      {OPTIONS.map((option) => {
        const active = option.key === value;
        return (
          <Pressable
            key={option.key}
            onPress={() => onChange(option.key)}
            style={[styles.tab, active && styles.tabActive]}
            accessibilityRole="button"
            accessibilityState={{ selected: active }}
          >
            <Text style={[styles.text, active && styles.textActive]}>{option.label}</Text>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    flexDirection: "row",
    padding: 4,
    borderRadius: 999,
    backgroundColor: COLORS.softBlue,
  },
  tab: { flex: 1, alignItems: "center", paddingVertical: 10, borderRadius: 999 },
  tabActive: { backgroundColor: COLORS.blue },
  text: { fontSize: 15, fontWeight: "600", color: COLORS.navy },
  textActive: { color: COLORS.white },
});
