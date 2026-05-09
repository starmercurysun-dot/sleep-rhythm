/** 显示用时间，如 6:15 PM（随浏览器区域） */
export function formatClock(hm: string | null): string {
  if (!hm) return "—";
  const [h, m] = hm.split(":").map(Number);
  const d = new Date();
  d.setHours(h, m, 0, 0);
  return d.toLocaleTimeString(undefined, {
    hour: "numeric",
    minute: "2-digit",
  });
}

/** 例：2026年5月9日星期六 */
export function formatChineseLongDate(isoDate: string): string {
  const [y, mo, da] = isoDate.split("-").map(Number);
  const d = new Date(y, mo - 1, da);
  return d.toLocaleDateString("zh-CN", {
    year: "numeric",
    month: "long",
    day: "numeric",
    weekday: "long",
  });
}

/** 例：Monday, Oct 23 */
export function formatLongWeekday(isoDate: string): string {
  const [y, mo, da] = isoDate.split("-").map(Number);
  const d = new Date(y, mo - 1, da);
  return d.toLocaleDateString("en-US", {
    weekday: "long",
    month: "short",
    day: "numeric",
  });
}

/** 区间 Oct 16 – Oct 22, 2026 */
export function formatWeekRangeLabel(daysIso: string[]): string {
  if (daysIso.length === 0) return "";
  const first = daysIso[0];
  const last = daysIso[daysIso.length - 1];
  const [y1, m1, d1] = first.split("-").map(Number);
  const [y2, m2, d2] = last.split("-").map(Number);
  const a = new Date(y1, m1 - 1, d1);
  const b = new Date(y2, m2 - 1, d2);
  const left = a.toLocaleDateString("en-US", { month: "short", day: "numeric" });
  const right = b.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
  return `${left} – ${right}`;
}

export function formatMinutesShort(total: number): string {
  if (!Number.isFinite(total) || total < 0) return "—";
  const h = Math.floor(total / 60);
  const m = Math.round(total % 60);
  if (h === 0) return `${m}m`;
  return `${h}h ${m > 0 ? `${m}m` : ""}`.trim();
}
