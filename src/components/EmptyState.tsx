import type { ComponentProps } from "react";
import { StyleSheet, Text, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { COLORS } from "../constants/colors";

type IconName = ComponentProps<typeof Ionicons>["name"];

type Props = {
  title: string;
  message?: string;
  icon?: IconName;
};

export default function EmptyState({ title, message, icon = "clipboard-outline" }: Props) {
  return (
    <View style={styles.wrap}>
      <View style={styles.iconCircle}>
        <Ionicons name={icon} size={30} color={COLORS.blue} />
      </View>
      <Text style={styles.title}>{title}</Text>
      {message ? <Text style={styles.message}>{message}</Text> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { alignItems: "center", paddingVertical: 48, paddingHorizontal: 24 },
  iconCircle: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: COLORS.softBlue,
    alignItems: "center",
    justifyContent: "center",
  },
  title: { marginTop: 14, fontSize: 18, fontWeight: "700", color: COLORS.navy },
  message: { marginTop: 6, fontSize: 15, color: COLORS.muted, textAlign: "center" },
});
