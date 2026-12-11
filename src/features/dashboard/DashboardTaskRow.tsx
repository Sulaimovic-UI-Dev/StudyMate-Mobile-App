import { Pressable, StyleSheet, Text } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { COLORS } from "../../constants/colors";
import { CARD_SHADOW } from "../../constants/theme";
import type { Task } from "../../types/task";

type Props = {
  task: Task;
  onToggle: () => void;
  onOpen: () => void;
};

// Compact task row for the Home list: check circle, title, chevron.
export default function DashboardTaskRow({ task, onToggle, onOpen }: Props) {
  return (
    <Pressable onPress={onOpen} style={styles.row} accessibilityRole="button">
      <Pressable
        onPress={onToggle}
        hitSlop={10}
        accessibilityRole="checkbox"
        accessibilityState={{ checked: task.completed }}
        accessibilityLabel={`Mark ${task.title} as ${task.completed ? "pending" : "done"}`}
      >
        <Ionicons
          name={task.completed ? "checkmark-circle" : "ellipse-outline"}
          size={28}
          color={task.completed ? COLORS.blue : COLORS.muted}
        />
      </Pressable>
      <Text style={[styles.title, task.completed && styles.titleDone]} numberOfLines={1}>
        {task.title}
      </Text>
      <Ionicons name="chevron-forward" size={20} color={COLORS.navy} />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    marginBottom: 10,
    paddingVertical: 14,
    paddingHorizontal: 14,
    borderRadius: 14,
    backgroundColor: COLORS.card,
    ...CARD_SHADOW,
  },
  title: { flex: 1, fontSize: 17, fontWeight: "700", color: COLORS.navy },
  titleDone: { textDecorationLine: "line-through", color: COLORS.muted },
});
