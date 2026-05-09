/** 单字母星期，用于图表横轴 M T W … */
export function weekdayLetterEn(iso: string): string {
  const [y, m, d] = iso.split("-").map(Number);
  const dt = new Date(y, m - 1, d);
  return dt.toLocaleDateString("en-US", { weekday: "narrow" });
}
