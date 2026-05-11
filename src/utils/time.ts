/** Parse "HH:mm" to minutes from midnight */
export function parseHM(s: string): number {
  const [h, m] = s.split(":").map(Number);
  return h * 60 + m;
}

/**
 * 将时刻映射到「夜间」时间轴：午后至午夜为当天；凌晨视为次日，便于与晚间目标比较。
 * 用于「不晚于目标」类判断（如目标 23:00，实际 00:30 记为已跨天，晚于目标）。
 */
export function nightAxisMinutes(hm: string): number {
  const m = parseHM(hm);
  if (m < 12 * 60) return m + 24 * 60;
  return m;
}

/** 实际时间是否不晚于目标（含整点同时算达成） */
export function isActualNoLaterThanGoal(actual: string, goal: string): boolean {
  return nightAxisMinutes(actual) <= nightAxisMinutes(goal);
}

export function formatMinutes(total: number): string {
  if (!Number.isFinite(total) || total < 0) return "—";
  const h = Math.floor(total / 60);
  const m = Math.round(total % 60);
  if (h === 0) return `${m} 分钟`;
  return `${h} 小时 ${m > 0 ? `${m} 分` : ""}`.trim();
}

export function formatHM(minutes: number): string {
  const h = Math.floor(minutes / 60) % 24;
  const m = Math.round(minutes % 60);
  return `${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}`;
}

/** Difference in minutes from time strings HH:mm (same calendar day; handles overnight bed if end < start poorly — caller avoids) */
export function diffMinutesHHMM(start: string, end: string): number {
  let a = parseHM(start);
  let b = parseHM(end);
  if (b < a) b += 24 * 60;
  return b - a;
}

export function todayISO(): string {
  const d = new Date();
  const y = d.getFullYear();
  const mo = String(d.getMonth() + 1).padStart(2, "0");
  const da = String(d.getDate()).padStart(2, "0");
  return `${y}-${mo}-${da}`;
}

export function addDaysISO(iso: string, delta: number): string {
  const [y, m, d] = iso.split("-").map(Number);
  const dt = new Date(y, m - 1, d + delta);
  const yy = dt.getFullYear();
  const mm = String(dt.getMonth() + 1).padStart(2, "0");
  const dd = String(dt.getDate()).padStart(2, "0");
  return `${yy}-${mm}-${dd}`;
}

/** Last 7 days ending today, oldest first */
export function last7DaysISO(): string[] {
  const out: string[] = [];
  for (let i = -6; i <= 0; i++) {
    out.push(addDaysISO(todayISO(), i));
  }
  return out;
}

/** Previous calendar week (7 days) before current rolling week: [-13..-7] */
export function previous7DaysISO(): string[] {
  const out: string[] = [];
  for (let i = -13; i <= -7; i++) {
    out.push(addDaysISO(todayISO(), i));
  }
  return out;
}

export function weekdayShort(iso: string): string {
  const [y, m, d] = iso.split("-").map(Number);
  const w = ["日", "一", "二", "三", "四", "五", "六"];
  return w[new Date(y, m - 1, d).getDay()];
}
