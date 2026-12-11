import type { ComponentProps } from "react";
import { Pressable, StyleSheet, Text, type StyleProp, type ViewStyle } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { COLORS } from "../constants/colors";
import { RADIUS } from "../constants/theme";

type IconName = ComponentProps<typeof Ionicons>["name"];

type Props = {
  title: string;
  onPress: () => void;
  variant?: "primary" | "soft";
  icon?: IconName;
  disabled?: boolean;
  style?: StyleProp<ViewStyle>;
};

export default function Button({ title, onPress, variant = "primary", icon, disabled, style }: Props) {
  const primary = variant === "primary";
  const textColor = primary ? COLORS.white : COLORS.navy;
  return (
    <Pressable
      onPress={onPress}
      disabled={disabled}
      accessibilityRole="button"
      accessibilityLabel={title}
      style={({ pressed }) => [
        styles.button,
        primary ? styles.primary : styles.soft,
        (pressed || disabled) && { opacity: disabled ? 0.5 : 0.85 },
        style,
      ]}
    >
      {icon ? <Ionicons name={icon} size={22} color={textColor} /> : null}
      <Text style={[styles.text, { color: textColor }]}>{title}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    paddingVertical: 15,
    paddingHorizontal: 20,
    borderRadius: RADIUS.md,
  },
  primary: { backgroundColor: COLORS.deepBlue },
  soft: { backgroundColor: COLORS.softBlue },
  text: { fontSize: 16, fontWeight: "700" },
});
