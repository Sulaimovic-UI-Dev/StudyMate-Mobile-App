import type { ReactNode } from "react";
import { StyleSheet, Text, View } from "react-native";
import { COLORS } from "../constants/colors";

type Props = {
  title: string;
  subtitle?: string;
  right?: ReactNode;
};

// Screen title row used by Tasks, Schedule, Progress and Add task.
export default function Header({ title, subtitle, right }: Props) {
  return (
    <View style={styles.row}>
      <View style={styles.texts}>
        <Text style={styles.title} accessibilityRole="header">
          {title}
        </Text>
        {subtitle ? <Text style={styles.subtitle}>{subtitle}</Text> : null}
      </View>
      {right}
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: "row", alignItems: "center", justifyContent: "space-between", marginBottom: 16 },
  texts: { flex: 1 },
  title: { fontSize: 30, fontWeight: "800", color: COLORS.navy },
  subtitle: { marginTop: 2, fontSize: 15, color: COLORS.muted },
});
