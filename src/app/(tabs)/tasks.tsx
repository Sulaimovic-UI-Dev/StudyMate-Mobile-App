import { useMemo, useState } from "react";
import { FlatList, Pressable, StyleSheet, TextInput, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";

import EmptyState from "../../components/EmptyState";
import Header from "../../components/Header";
import TaskCard from "../../components/TaskCard";
import { COLORS } from "../../constants/colors";
import { useTasks } from "../../context/TaskContext";
import FilterChips from "../../features/tasks/FilterChips";
import { filterTasks, type TaskFilter } from "../../features/tasks/taskFilters";

// Task management tab: view, search, filter, complete and delete tasks.
export default function TasksScreen() {
  const router = useRouter();
  const { tasks, toggleTask, deleteTask } = useTasks();
  const [filter, setFilter] = useState<TaskFilter>("all");
  const [query, setQuery] = useState("");
  const [searching, setSearching] = useState(false);

  const visible = useMemo(() => filterTasks(tasks, filter, query), [tasks, filter, query]);

  const toggleSearch = () => {
    if (searching) setQuery("");
    setSearching(!searching);
  };

  return (
    <SafeAreaView style={styles.safe} edges={["top"]}>
      <FlatList
        data={visible}
        keyExtractor={(task) => task.id}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
        ListHeaderComponent={
          <View>
            <Header
              title="Tasks"
              right={
                <Pressable
                  onPress={toggleSearch}
                  hitSlop={10}
                  accessibilityRole="button"
                  accessibilityLabel={searching ? "Close search" : "Search tasks"}
                >
                  <Ionicons name={searching ? "close" : "search"} size={26} color={COLORS.navy} />
                </Pressable>
              }
            />
            {searching ? (
              <TextInput
                value={query}
                onChangeText={setQuery}
                placeholder="Search tasks"
                placeholderTextColor={COLORS.muted}
                autoFocus
                style={styles.search}
              />
            ) : null}
            <FilterChips value={filter} onChange={setFilter} />
          </View>
        }
        renderItem={({ item }) => (
          <TaskCard task={item} onToggle={() => toggleTask(item.id)} onDelete={() => deleteTask(item.id)} />
        )}
        ListEmptyComponent={
          tasks.length === 0 ? (
            <EmptyState title="No tasks yet" message="Tap the + button to add your first task." />
          ) : (
            <EmptyState
              icon="search-outline"
              title="No matching tasks"
              message="Try a different filter or search."
            />
          )
        }
      />

      <Pressable
        onPress={() => router.push("/add-task")}
        style={({ pressed }) => [styles.fab, pressed && { opacity: 0.85 }]}
        accessibilityRole="button"
        accessibilityLabel="Add task"
      >
        <Ionicons name="add" size={34} color={COLORS.white} />
      </Pressable>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: COLORS.bg },
  content: { padding: 20, paddingBottom: 110 },
  search: {
    marginBottom: 14,
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 14,
    backgroundColor: COLORS.card,
    borderWidth: 1,
    borderColor: COLORS.trackBlue,
    fontSize: 16,
    color: COLORS.navy,
  },
  fab: {
    position: "absolute",
    right: 20,
    bottom: 24,
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: COLORS.blue,
    alignItems: "center",
    justifyContent: "center",
    shadowColor: COLORS.deepBlue,
    shadowOpacity: 0.35,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 6 },
    elevation: 8,
  },
});
