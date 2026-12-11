import { Pressable, StyleSheet, Text, View } from "react-native";
import { COLORS } from "../../constants/colors";
import { FILTERS, type TaskFilter } from "./taskFilters";

type Props = {
  value: TaskFilter;
  onChange: (filter: TaskFilter) => void;
};

// All / Pending / Done chips on the Tasks screen.
export default function FilterChips({ value, onChange }: Props) {
  return (
    <View style={styles.row}>
      {FILTERS.map((filter) => {
        const active = filter.key === value;
        return (
          <Pressable
            key={filter.key}
            onPress={() => onChange(filter.key)}
            style={[styles.chip, active && styles.chipActive]}
            accessibilityRole="button"
            accessibilityState={{ selected: active }}
          >
            <Text style={[styles.text, active && styles.textActive]}>{filter.label}</Text>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: "row", gap: 10, marginBottom: 16 },
  chip: {
    flex: 1,
    alignItems: "center",
    paddingVertical: 10,
    borderRadius: 999,
    backgroundColor: COLORS.softBlue,
  },
  chipActive: { backgroundColor: COLORS.blue },
  text: { fontSize: 15, fontWeight: "600", color: COLORS.navy },
  textActive: { color: COLORS.white },
});
