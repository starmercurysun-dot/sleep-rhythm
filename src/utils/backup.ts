import { SLEEP_GOALS_KEY } from "../hooks/useSleepGoals";
import type { SleepGoals } from "../hooks/useSleepGoals";
import type { Profile } from "../hooks/useProfile";
import { PROFILE_KEY } from "../hooks/useProfile";
import { STORAGE_KEY } from "../types";

/** 与 App 内每日首次套用睡眠目标的 session 标记一致 */
export const GOAL_DAY_SYNC_PREFIX = "lt-goal-day-sync:";

export type BackupPayload = {
  app?: string;
  version?: string;
  exportedAt?: string;
  profile?: Profile;
  sleepGoals?: unknown;
  records?: Record<string, unknown>;
};

function normalizeSleepGoals(raw: unknown): SleepGoals {
  if (!raw || typeof raw !== "object") {
    return { bedTarget: null, phoneTarget: null };
  }
  const o = raw as Record<string, unknown>;
  return {
    bedTarget: typeof o.bedTarget === "string" ? o.bedTarget : null,
    phoneTarget: typeof o.phoneTarget === "string" ? o.phoneTarget : null,
  };
}

/** 清除「今日已套用目标」标记，导入或修数据后可在当日重新按规则套用 */
export function clearGoalDaySyncFlags(): void {
  try {
    for (let i = sessionStorage.length - 1; i >= 0; i--) {
      const k = sessionStorage.key(i);
      if (k?.startsWith(GOAL_DAY_SYNC_PREFIX)) sessionStorage.removeItem(k);
    }
  } catch {
    /* ignore */
  }
}

/**
 * 将备份写入 localStorage（不刷新页面）。
 * `records` 必填；`sleepGoals` / `profile` 若存在则覆盖对应键。
 */
export function applyBackupFromParsed(data: unknown): { ok: true } | { ok: false; message: string } {
  if (!data || typeof data !== "object") {
    return { ok: false, message: "文件内容不是 JSON 对象" };
  }
  const o = data as BackupPayload;

  if (!o.records || typeof o.records !== "object") {
    return { ok: false, message: "备份中缺少 records（每日记录）字段" };
  }

  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(o.records));
  } catch {
    return { ok: false, message: "无法写入本地存储（空间不足或浏览器限制）" };
  }

  if (Object.prototype.hasOwnProperty.call(o, "sleepGoals")) {
    const sg = normalizeSleepGoals(o.sleepGoals);
    try {
      localStorage.setItem(SLEEP_GOALS_KEY, JSON.stringify(sg));
    } catch {
      /* ignore */
    }
  }

  if (o.profile && typeof o.profile === "object") {
    const p = o.profile as Profile;
    if (typeof p.displayName === "string" && typeof p.email === "string") {
      try {
        localStorage.setItem(PROFILE_KEY, JSON.stringify({ displayName: p.displayName, email: p.email }));
      } catch {
        /* ignore */
      }
    }
  }

  clearGoalDaySyncFlags();

  return { ok: true };
}
