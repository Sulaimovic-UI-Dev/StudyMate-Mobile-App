import { useState } from "react";
import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";

import ProgressRing from "../../components/ProgressRing";
import { COLORS } from "../../constants/colors";
import { CARD_SHADOW } from "../../constants/theme";
import { useTasks } from "../../context/TaskContext";
import DashboardTaskRow from "../../features/dashboard/DashboardTaskRow";
import WeekStrip from "../../features/dashboard/WeekStrip";
import { dayLabel, getWeekDays, toISODate } from "../../utils/date";

// The design reference greets "Chioma". Change this name once the app has real users.
const USER_NAME = "Chioma";

// Home / Dashboard tab.
export default function HomeScreen() {
  const router = useRouter();
  const { tasks, toggleTask } = useTasks();

  const now = new Date();
  const todayISO = toISODate(now);
  const days = getWeekDays(now);
  const [selectedISO, setSelectedISO] = useState(() =>
    days.some((d) => toISODate(d) === todayISO) ? todayISO : toISODate(days[0])
  );

  // The progress summary counts every task in the app
  const total = tasks.length;
  const done = tasks.filter((t) => t.completed).length;
  const percent = total === 0 ? 0 : Math.round((done / total) * 100);

  // Tasks due on the selected day
  const dayTasks = tasks.filter((t) => t.dueDate.slice(0, 10) === selectedISO);
  const selectedDate = days.find((d) => toISODate(d) === selectedISO) ?? now;
  const listTitle = selectedISO === todayISO ? "Today" : dayLabel(selectedDate);

  return (
    <SafeAreaView style={styles.safe} edges={["top"]}>
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.headerRow}>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>{USER_NAME.charAt(0).toUpperCase()}</Text>
          </View>
          <View style={styles.bell} accessibilityLabel="Notifications">
            <Ionicons name="notifications-outline" size={24} color={COLORS.navy} />
            <View style={styles.bellDot} />
          </View>
        </View>

        <Text style={styles.greeting}>Hi, {USER_NAME} 👋</Text>

        <WeekStrip days={days} selectedISO={selectedISO} onSelect={setSelectedISO} />

        <View style={styles.progressCard}>
          <ProgressRing percent={percent} />
          <View style={styles.divider} />
          <View style={styles.progressInfo}>
            <Text style={styles.progressCount}>
              {done} of {total}
            </Text>
            <Text style={styles.progressLabel}>tasks done</Text>
            <View style={styles.barTrack}>
              <View style={[styles.barFill, { width: `${percent}%` }]} />
            </View>
          </View>
        </View>

        <View style={styles.actions}>
          <Pressable
            style={styles.actionButton}
            onPress={() => router.push("/add-task")}
            accessibilityRole="button"
            accessibilityLabel="Add task"
          >
            <Ionicons name="add" size={32} color={COLORS.blue} />
            <Text style={styles.actionText}>Task</Text>
          </Pressable>
          <Pressable
            style={styles.actionButton}
            onPress={() => router.push("/schedule")}
            accessibilityRole="button"
            accessibilityLabel="Open schedule"
          >
            <Ionicons name="calendar-outline" size={28} color={COLORS.navy} />
            <Text style={styles.actionText}>Schedule</Text>
          </Pressable>
        </View>

        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>{listTitle}</Text>
          <View style={styles.badge}>
            <Text style={styles.badgeText}>{dayTasks.length}</Text>
          </View>
        </View>

        {dayTasks.length === 0 ? (
          <Text style={styles.empty}>No tasks for this day.</Text>
        ) : (
          dayTasks.map((task) => (
            <DashboardTaskRow
              key={task.id}
              task={task}
              onToggle={() => toggleTask(task.id)}
              onOpen={() => router.push("/tasks")}
            />
          ))
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: COLORS.bg },
  content: { padding: 20, paddingBottom: 32 },
  headerRow: { flexDirection: "row", justifyContent: "space-between", alignItems: "center" },
  avatar: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: COLORS.softBlue,
    alignItems: "center",
    justifyContent: "center",
  },
  avatarText: { fontSize: 24, fontWeight: "800", color: COLORS.blue },
  bell: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: COLORS.card,
    alignItems: "center",
    justifyContent: "center",
    ...CARD_SHADOW,
  },
  bellDot: {
    position: "absolute",
    top: 9,
    right: 11,
    width: 9,
    height: 9,
    borderRadius: 5,
    backgroundColor: COLORS.blue,
  },
  greeting: { marginTop: 10, marginBottom: 18, fontSize: 26, fontWeight: "800", color: COLORS.navy },
  progressCard: {
    marginTop: 18,
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: COLORS.card,
    borderRadius: 20,
    padding: 16,
    ...CARD_SHADOW,
  },
  divider: {
    width: 1,
    alignSelf: "stretch",
    marginHorizontal: 16,
    backgroundColor: COLORS.trackBlue,
  },
  progressInfo: { flex: 1 },
  progressCount: { fontSize: 20, fontWeight: "800", color: COLORS.navy },
  progressLabel: { marginTop: 2, fontSize: 15, color: COLORS.muted },
  barTrack: {
    marginTop: 12,
    height: 8,
    borderRadius: 4,
    backgroundColor: COLORS.trackBlue,
    overflow: "hidden",
  },
  barFill: { height: 8, borderRadius: 4, backgroundColor: COLORS.blue },
  actions: { marginTop: 16, flexDirection: "row", gap: 14 },
  actionButton: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 14,
    borderRadius: 16,
    backgroundColor: COLORS.softBlue,
  },
  actionText: { marginTop: 2, fontSize: 16, fontWeight: "600", color: COLORS.navy },
  sectionHeader: {
    marginTop: 24,
    marginBottom: 12,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  sectionTitle: { fontSize: 22, fontWeight: "800", color: COLORS.navy },
  badge: {
    minWidth: 26,
    height: 26,
    borderRadius: 13,
    paddingHorizontal: 6,
    backgroundColor: COLORS.softBlue,
    alignItems: "center",
    justifyContent: "center",
  },
  badgeText: { fontSize: 14, fontWeight: "700", color: COLORS.blue },
  empty: { fontSize: 15, color: COLORS.muted, paddingVertical: 12 },
});
