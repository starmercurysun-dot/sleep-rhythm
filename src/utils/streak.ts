import type { DayEntry } from "../types";
import { addDaysISO, todayISO } from "./time";

function dayHasActivity(e?: DayEntry): boolean {
  if (!e) return false;
  return !!(e.workEnd || e.homeArrival || e.bedTime || e.phoneDown);
}

/** 从今天起向前连续有关键记录的天数 */
export function computeStreak(byDate: Record<string, DayEntry>): number {
  let streak = 0;
  let d = todayISO();
  if (!dayHasActivity(byDate[d])) {
    d = addDaysISO(d, -1);
  }
  for (let i = 0; i < 400; i++) {
    if (!dayHasActivity(byDate[d])) break;
    streak++;
    d = addDaysISO(d, -1);
  }
  return streak;
}
