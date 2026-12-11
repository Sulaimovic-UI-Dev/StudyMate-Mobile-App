export const DAY_NAMES = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
export const MONTH_NAMES = [
  "Jan", "Feb", "Mar", "Apr", "May", "Jun",
  "Jul", "Aug", "Sep", "Oct", "Nov", "Dec",
];

// Local date as YYYY-MM-DD (toISOString() would shift it to UTC)
export function toISODate(date: Date): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

// Reads the YYYY-MM-DD part of a stored date string as a local date
export function parseISODate(iso: string): Date {
  const [y, m, d] = iso.slice(0, 10).split("-").map(Number);
  return new Date(y, m - 1, d);
}

export function addDays(date: Date, days: number): Date {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate() + days);
}

// Monday of the week that contains the given date
export function startOfWeek(date: Date): Date {
  const day = date.getDay(); // 0 = Sunday ... 6 = Saturday
  return addDays(date, day === 0 ? -6 : 1 - day);
}

// Monday to Friday for the Home date strip. On Saturday and Sunday it shows next week.
export function getWeekDays(today: Date): Date[] {
  const day = today.getDay();
  const monday = startOfWeek(today);
  const start = day === 0 || day === 6 ? addDays(monday, 7) : monday;
  return Array.from({ length: 5 }, (_, i) => addDays(start, i));
}

// e.g. "Wed, 9 Dec"
export function dayLabel(date: Date): string {
  return `${DAY_NAMES[date.getDay()]}, ${date.getDate()} ${MONTH_NAMES[date.getMonth()]}`;
}

// e.g. "Dec 14"
export function shortDate(iso: string): string {
  const d = parseISODate(iso);
  return `${MONTH_NAMES[d.getMonth()]} ${d.getDate()}`;
}

// "Today", "Tomorrow" or e.g. "Wed, 16 Dec"
export function relativeDayLabel(iso: string, today: Date): string {
  if (iso === toISODate(today)) return "Today";
  if (iso === toISODate(addDays(today, 1))) return "Tomorrow";
  return dayLabel(parseISODate(iso));
}
