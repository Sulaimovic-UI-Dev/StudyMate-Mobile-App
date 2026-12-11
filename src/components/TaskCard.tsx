import { useState } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { COLORS } from "../constants/colors";
import { CARD_SHADOW, RADIUS } from "../constants/theme";
import type { Task } from "../types/task";
import { shortDate, toISODate } from "../utils/date";

type Props = {
  task: Task;
  onToggle: () => void;
  onDelete: () => void;
};

// One task in the Tasks and Schedule lists: complete circle, title, due date, delete.
export default function TaskCard({ task, onToggle, onDelete }: Props) {
  // Delete asks for a second tap so a task is never removed by accident
  const [confirming, setConfirming] = useState(false);

  const dueISO = task.dueDate.slice(0, 10);
  const overdue = !task.completed && dueISO < toISODate(new Date());
  const date = shortDate(dueISO);
  const meta = task.subject ? `${date} · ${task.subject}` : date;

  return (
    <View style={styles.card}>
      <Pressable
        onPress={onToggle}
        hitSlop={10}
        accessibilityRole="checkbox"
        accessibilityState={{ checked: task.completed }}
        accessibilityLabel={`Mark ${task.title} as ${task.completed ? "pending" : "done"}`}
      >
        <Ionicons
          name={task.completed ? "checkmark-circle" : "ellipse-outline"}
          size={30}
          color={task.completed ? COLORS.blue : COLORS.muted}
        />
      </Pressable>

      <View style={styles.texts}>
        <Text style={[styles.title, task.completed && styles.titleDone]} numberOfLines={2}>
          {task.title}
        </Text>
        <View style={styles.metaRow}>
          <Ionicons name="calendar-outline" size={15} color={overdue ? COLORS.danger : COLORS.muted} />
          <Text style={[styles.meta, overdue && styles.metaOverdue]} numberOfLines={1}>
            {overdue ? `${meta} · Overdue` : meta}
          </Text>
        </View>
      </View>

      {confirming ? (
        <View style={styles.confirmRow}>
          <Pressable onPress={onDelete} hitSlop={8} accessibilityRole="button" accessibilityLabel={`Confirm delete ${task.title}`}>
            <Text style={styles.deleteText}>Delete</Text>
          </Pressable>
          <Pressable onPress={() => setConfirming(false)} hitSlop={8} accessibilityRole="button" accessibilityLabel="Cancel delete">
            <Text style={styles.cancelText}>Cancel</Text>
          </Pressable>
        </View>
      ) : (
        <Pressable
          onPress={() => setConfirming(true)}
          hitSlop={10}
          accessibilityRole="button"
          accessibilityLabel={`Delete ${task.title}`}
        >
          <Ionicons name="trash-outline" size={22} color={COLORS.muted} />
        </Pressable>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: "row",
    alignItems: "center",
    gap: 14,
    marginBottom: 12,
    paddingVertical: 14,
    paddingHorizontal: 14,
    borderRadius: RADIUS.md,
    backgroundColor: COLORS.card,
    ...CARD_SHADOW,
  },
  texts: { flex: 1 },
  title: { fontSize: 17, fontWeight: "700", color: COLORS.navy },
  titleDone: { textDecorationLine: "line-through", color: COLORS.muted },
  metaRow: { marginTop: 5, flexDirection: "row", alignItems: "center", gap: 6 },
  meta: { flexShrink: 1, fontSize: 14, color: COLORS.muted },
  metaOverdue: { color: COLORS.danger },
  confirmRow: { alignItems: "flex-end", gap: 8 },
  deleteText: { fontSize: 14, fontWeight: "700", color: COLORS.danger },
  cancelText: { fontSize: 14, fontWeight: "600", color: COLORS.muted },
});
