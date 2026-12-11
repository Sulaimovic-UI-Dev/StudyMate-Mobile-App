import { Pressable, StyleSheet, Text, View } from "react-native";
import { COLORS } from "../../constants/colors";
import { CARD_SHADOW } from "../../constants/theme";
import { DAY_NAMES, toISODate } from "../../utils/date";

type Props = {
  days: Date[];
  selectedISO: string;
  onSelect: (iso: string) => void;
};

// The Mon to Fri date strip at the top of Home.
export default function WeekStrip({ days, selectedISO, onSelect }: Props) {
  return (
    <View style={styles.row}>
      {days.map((date) => {
        const iso = toISODate(date);
        const active = iso === selectedISO;
        const name = DAY_NAMES[date.getDay()];
        return (
          <Pressable
            key={iso}
            onPress={() => onSelect(iso)}
            style={[styles.day, active && styles.dayActive]}
            accessibilityRole="button"
            accessibilityState={{ selected: active }}
            accessibilityLabel={`${name} ${date.getDate()}`}
          >
            <Text style={[styles.name, active && styles.textActive]}>{name}</Text>
            <Text style={[styles.number, active && styles.textActive]}>{date.getDate()}</Text>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: "row", gap: 8 },
  day: {
    flex: 1,
    alignItems: "center",
    paddingVertical: 10,
    borderRadius: 14,
    backgroundColor: COLORS.card,
    ...CARD_SHADOW,
  },
  dayActive: { backgroundColor: COLORS.blue },
  name: { fontSize: 12, fontWeight: "600", color: COLORS.muted },
  number: { marginTop: 4, fontSize: 18, fontWeight: "800", color: COLORS.navy },
  textActive: { color: COLORS.white },
});
