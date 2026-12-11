import type { Task } from "../../types/task";

export type TaskFilter = "all" | "pending" | "done";

export const FILTERS: { key: TaskFilter; label: string }[] = [
  { key: "all", label: "All" },
  { key: "pending", label: "Pending" },
  { key: "done", label: "Done" },
];

// Earliest due date first; tasks due the same day keep the order they were created in.
export function sortTasks(tasks: Task[]): Task[] {
  return [...tasks].sort(
    (a, b) => a.dueDate.localeCompare(b.dueDate) || a.createdAt.localeCompare(b.createdAt)
  );
}

export function filterTasks(tasks: Task[], filter: TaskFilter, query: string): Task[] {
  const q = query.trim().toLowerCase();
  return sortTasks(tasks).filter((task) => {
    if (filter === "pending" && task.completed) return false;
    if (filter === "done" && !task.completed) return false;
    if (q && !`${task.title} ${task.subject}`.toLowerCase().includes(q)) return false;
    return true;
  });
}
