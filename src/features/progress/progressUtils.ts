import type { Task } from "../../types/task";
import { MONTH_NAMES, DAY_NAMES, addDays, startOfWeek, toISODate } from "../../utils/date";

export type Period = "week" | "month" | "semester";

export type Bar = { label: string; value: number; highlight: boolean };

export type ProgressStats = {
  done: number;
  pending: number;
  total: number;
  percent: number;
  chartTitle: string;
  bars: Bar[];
};

// Works out the ring numbers and the bar chart for the chosen period.
// Tasks are placed by their due date. A bar counts the tasks finished in that slot.
//   week     = Monday to Sunday of this week, one bar per day
//   month    = this calendar month, one bar per week of the month
//   semester = the last 6 months including this one, one bar per month
export function buildProgress(tasks: Task[], period: Period, now: Date): ProgressStats {
  let start: Date;
  let end: Date;
  let bars: Bar[];
  let binOf: (due: Date) => number;
  let chartTitle: string;

  if (period === "week") {
    start = startOfWeek(now);
    end = addDays(start, 6);
    bars = Array.from({ length: 7 }, (_, i) => {
      const day = addDays(start, i);
      return { label: DAY_NAMES[day.getDay()], value: 0, highlight: toISODate(day) === toISODate(now) };
    });
    binOf = (due) => Math.round((due.getTime() - start.getTime()) / 86400000);
    chartTitle = "Tasks done each day";
  } else if (period === "month") {
    start = new Date(now.getFullYear(), now.getMonth(), 1);
    end = new Date(now.getFullYear(), now.getMonth() + 1, 0);
    const weeks = Math.ceil(end.getDate() / 7);
    bars = Array.from({ length: weeks }, (_, i) => ({
      label: `W${i + 1}`,
      value: 0,
      highlight: Math.floor((now.getDate() - 1) / 7) === i,
    }));
    binOf = (due) => Math.floor((due.getDate() - 1) / 7);
    chartTitle = "Tasks done each week";
  } else {
    start = new Date(now.getFullYear(), now.getMonth() - 5, 1);
    end = new Date(now.getFullYear(), now.getMonth() + 1, 0);
    bars = Array.from({ length: 6 }, (_, i) => {
      const month = new Date(now.getFullYear(), now.getMonth() - 5 + i, 1);
      return { label: MONTH_NAMES[month.getMonth()], value: 0, highlight: i === 5 };
    });
    binOf = (due) =>
      (due.getFullYear() - start.getFullYear()) * 12 + (due.getMonth() - start.getMonth());
    chartTitle = "Tasks done each month";
  }

  const startISO = toISODate(start);
  const endISO = toISODate(end);

  let done = 0;
  let total = 0;
  for (const task of tasks) {
    const iso = task.dueDate.slice(0, 10);
    if (iso < startISO || iso > endISO) continue;
    total += 1;
    if (!task.completed) continue;
    done += 1;
    const [y, m, d] = iso.split("-").map(Number);
    const index = binOf(new Date(y, m - 1, d));
    if (index >= 0 && index < bars.length) bars[index].value += 1;
  }

  return {
    done,
    pending: total - done,
    total,
    percent: total === 0 ? 0 : Math.round((done / total) * 100),
    chartTitle,
    bars,
  };
}
