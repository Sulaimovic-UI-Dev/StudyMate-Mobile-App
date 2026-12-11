import type { Task } from "../../types/task";
import { relativeDayLabel, toISODate } from "../../utils/date";
import { sortTasks } from "../tasks/taskFilters";

export type ScheduleSection = {
  key: string;
  title: string;
  overdue: boolean;
  tasks: Task[];
};

// Groups tasks for the Schedule screen: unfinished late tasks first,
// then one section per due date from today onwards.
export function groupByDay(tasks: Task[], today: Date): ScheduleSection[] {
  const todayISO = toISODate(today);
  const sorted = sortTasks(tasks);
  const sections: ScheduleSection[] = [];

  const overdue = sorted.filter((t) => !t.completed && t.dueDate.slice(0, 10) < todayISO);
  if (overdue.length > 0) {
    sections.push({ key: "overdue", title: "Overdue", overdue: true, tasks: overdue });
  }

  for (const task of sorted) {
    const iso = task.dueDate.slice(0, 10);
    if (iso < todayISO) continue;
    const last = sections[sections.length - 1];
    if (last && last.key === iso) {
      last.tasks.push(task);
    } else {
      sections.push({ key: iso, title: relativeDayLabel(iso, today), overdue: false, tasks: [task] });
    }
  }

  return sections;
}
