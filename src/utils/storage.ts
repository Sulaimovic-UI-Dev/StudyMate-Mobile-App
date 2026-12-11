import AsyncStorage from "@react-native-async-storage/async-storage";
import type { Task } from "../types/task";

// The one place tasks are saved to and read from the device.
const STORAGE_KEY = "studymate.tasks.v1";

function isTask(value: unknown): value is Task {
  if (typeof value !== "object" || value === null) return false;
  const t = value as Record<string, unknown>;
  return (
    typeof t.id === "string" &&
    typeof t.title === "string" &&
    typeof t.subject === "string" &&
    typeof t.dueDate === "string" &&
    typeof t.completed === "boolean" &&
    typeof t.createdAt === "string"
  );
}

// Returns null when nothing has been saved yet (first launch) or the data is unreadable.
export async function loadTasks(): Promise<Task[] | null> {
  try {
    const raw = await AsyncStorage.getItem(STORAGE_KEY);
    if (raw === null) return null;
    const parsed: unknown = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.filter(isTask) : null;
  } catch {
    return null;
  }
}

export async function saveTasks(tasks: Task[]): Promise<void> {
  try {
    await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
  } catch {
    // Saving is best effort: the app keeps working from memory if storage fails.
  }
}
