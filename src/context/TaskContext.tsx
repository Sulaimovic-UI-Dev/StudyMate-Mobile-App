import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import type { Task } from "../types/task";
import { addDays, toISODate } from "../utils/date";
import { loadTasks, saveTasks } from "../utils/storage";

// Set to false to start with an empty task list instead of the demo tasks.
const SEED_SAMPLE_TASKS = false;

export type NewTask = { title: string; subject: string; dueDate: string };

type TaskContextValue = {
  tasks: Task[];
  loaded: boolean;
  addTask: (input: NewTask) => void;
  toggleTask: (id: string) => void;
  deleteTask: (id: string) => void;
};

const TaskContext = createContext<TaskContextValue | null>(null);

// Demo tasks shown on the very first launch, dated around today.
function createSampleTasks(): Task[] {
  const now = new Date();
  const created = now.toISOString();
  const day = (offset: number) => toISODate(addDays(now, offset));
  return [
    { id: "sample-1", title: "Read ISM 420", subject: "ISM 420", dueDate: day(0), completed: true, createdAt: created },
    { id: "sample-2", title: "Project draft", subject: "Project", dueDate: day(0), completed: false, createdAt: created },
    { id: "sample-3", title: "Assignment (ISM 308)", subject: "ISM 308", dueDate: day(2), completed: true, createdAt: created },
    { id: "sample-4", title: "GST revision", subject: "GST", dueDate: day(3), completed: true, createdAt: created },
  ];
}

export function TaskProvider({ children }: { children: ReactNode }) {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loaded, setLoaded] = useState(false);

  // Load saved tasks once when the app starts
  useEffect(() => {
    let active = true;
    loadTasks().then((stored) => {
      if (!active) return;
      setTasks(stored ?? (SEED_SAMPLE_TASKS ? createSampleTasks() : []));
      setLoaded(true);
    });
    return () => {
      active = false;
    };
  }, []);

  // Save after every change, but only once the first load has finished
  useEffect(() => {
    if (loaded) saveTasks(tasks);
  }, [tasks, loaded]);

  const addTask = useCallback((input: NewTask) => {
    const now = new Date();
    const task: Task = {
      id: `${now.getTime()}-${Math.random().toString(36).slice(2, 8)}`,
      title: input.title.trim(),
      subject: input.subject.trim(),
      dueDate: input.dueDate,
      completed: false,
      createdAt: now.toISOString(),
    };
    setTasks((prev) => [task, ...prev]);
  }, []);

  const toggleTask = useCallback((id: string) => {
    setTasks((prev) => prev.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t)));
  }, []);

  const deleteTask = useCallback((id: string) => {
    setTasks((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const value = useMemo(
    () => ({ tasks, loaded, addTask, toggleTask, deleteTask }),
    [tasks, loaded, addTask, toggleTask, deleteTask]
  );

  return <TaskContext.Provider value={value}>{children}</TaskContext.Provider>;
}

export function useTasks(): TaskContextValue {
  const ctx = useContext(TaskContext);
  if (!ctx) throw new Error("useTasks must be used inside <TaskProvider>");
  return ctx;
}
