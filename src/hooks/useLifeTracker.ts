import { useCallback, useEffect, useMemo, useState } from "react";
import type { DayEntry, TimeField } from "../types";
import { STORAGE_KEY } from "../types";
import { todayISO } from "../utils/time";

function emptyEntry(date: string): DayEntry {
  return {
    date,
    workEnd: null,
    homeArrival: null,
    bedTime: null,
    phoneDown: null,
  };
}

/** 兼容旧版本地数据结构 */
function migrateEntry(raw: unknown, date: string): DayEntry {
  if (!raw || typeof raw !== "object") return emptyEntry(date);
  const o = raw as Record<string, unknown>;
  const str = (k: string) => (typeof o[k] === "string" ? (o[k] as string) : null);
  return {
    date,
    workEnd: str("workEnd"),
    homeArrival: str("homeArrival"),
    bedTime: str("bedTime"),
    phoneDown: str("phoneDown"),
  };
}

function load(): Record<string, DayEntry> {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw) as Record<string, unknown>;
    if (!parsed || typeof parsed !== "object") return {};
    const out: Record<string, DayEntry> = {};
    for (const [date, val] of Object.entries(parsed)) {
      out[date] = migrateEntry(val, date);
    }
    return out;
  } catch {
    return {};
  }
}

function save(data: Record<string, DayEntry>) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch {
    /* 隐私模式 / 存储满时避免整页崩溃 */
  }
}

export function useLifeTracker() {
  const [byDate, setByDate] = useState<Record<string, DayEntry>>(() => load());

  useEffect(() => {
    save(byDate);
  }, [byDate]);

  const today = todayISO();

  const getOrCreate = useCallback(
    (date: string): DayEntry => {
      return byDate[date] ?? emptyEntry(date);
    },
    [byDate]
  );

  const setField = useCallback((date: string, field: TimeField, value: string | null) => {
    setByDate((prev) => {
      const cur = prev[date] ?? emptyEntry(date);
      return {
        ...prev,
        [date]: { ...cur, [field]: value },
      };
    });
  }, []);

  const clearDayTimes = useCallback((date: string) => {
    setByDate((prev) => {
      const cur = prev[date] ?? emptyEntry(date);
      return {
        ...prev,
        [date]: {
          ...cur,
          workEnd: null,
          homeArrival: null,
          bedTime: null,
          phoneDown: null,
        },
      };
    });
  }, []);

  const todayEntry = useMemo(() => getOrCreate(today), [getOrCreate, today]);

  return {
    byDate,
    todayISO: today,
    todayEntry,
    getOrCreate,
    setField,
    clearDayTimes,
  };
}
