export type TimeField = "workEnd" | "homeArrival" | "bedTime" | "phoneDown";

export interface DayEntry {
  /** ISO date yyyy-mm-dd */
  date: string;
  workEnd: string | null;
  homeArrival: string | null;
  /** 上床准备入睡时刻 */
  bedTime: string | null;
  /** 放下手机 / 结束屏幕时间 */
  phoneDown: string | null;
}

export const TIME_LABELS: Record<TimeField, string> = {
  workEnd: "下班时间",
  homeArrival: "到家时间",
  bedTime: "上床时间",
  phoneDown: "放下手机",
};

export const STORAGE_KEY = "life-tracker-v1";
