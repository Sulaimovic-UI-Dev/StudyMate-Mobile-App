// Shared Task type. Every screen uses this one definition.
// dueDate and createdAt are stored as strings; dueDate always starts with YYYY-MM-DD.
export type Task = {
  id: string;
  title: string;
  subject: string;
  dueDate: string;
  completed: boolean;
  createdAt: string;
};
