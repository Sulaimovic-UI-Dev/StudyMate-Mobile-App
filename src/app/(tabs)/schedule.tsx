import { Fragment, useMemo } from "react";
import { ScrollView, StyleSheet, Text } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import EmptyState from "../../components/EmptyState";
import Header from "../../components/Header";
import TaskCard from "../../components/TaskCard";
import { COLORS } from "../../constants/colors";
import { useTasks } from "../../context/TaskContext";
import { groupByDay } from "../../features/schedule/groupTasks";

// Schedule tab: tasks grouped by due date, with late tasks on top.
export default function ScheduleScreen() {
  const { tasks, toggleTask, deleteTask } = useTasks();
  const sections = useMemo(() => groupByDay(tasks, new Date()), [tasks]);

  return (
    <SafeAreaView style={styles.safe} edges={["top"]}>
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <Header title="Schedule" subtitle="Your tasks by due date" />

        {sections.length === 0 ? (
          <EmptyState
            icon="calendar-clear-outline"
            title="Nothing scheduled"
            message="Tasks you add will show up here by due date."
          />
        ) : (
          sections.map((section) => (
            <Fragment key={section.key}>
              <Text style={[styles.sectionTitle, section.overdue && styles.sectionOverdue]}>
                {section.title}
              </Text>
              {section.tasks.map((task) => (
                <TaskCard
                  key={task.id}
                  task={task}
                  onToggle={() => toggleTask(task.id)}
                  onDelete={() => deleteTask(task.id)}
                />
              ))}
            </Fragment>
          ))
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: COLORS.bg },
  content: { padding: 20, paddingBottom: 32 },
  sectionTitle: { marginTop: 8, marginBottom: 10, fontSize: 18, fontWeight: "800", color: COLORS.navy },
  sectionOverdue: { color: COLORS.danger },
});
