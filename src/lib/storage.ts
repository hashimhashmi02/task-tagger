import { Task, TaskSchema } from "./types";

const KEY = "task_tagger_v1";

export function loadTasks(): Task[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as unknown[];
    return parsed
      .map((t) => TaskSchema.safeParse(t))
      .filter((r) => r.success)
      .map((r) => (r as any).data as Task);
  } catch { return []; }
}

export function saveTasks(tasks: Task[]) {
  if (typeof window === "undefined") return;
  localStorage.setItem(KEY, JSON.stringify(tasks));
}
