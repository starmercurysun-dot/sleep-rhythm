import { useCallback, useEffect, useState } from "react";

export const SLEEP_GOALS_KEY = "life-tracker-sleep-goals-v1";

export type SleepGoals = {
  bedTarget: string | null;
  phoneTarget: string | null;
};

function defaultGoals(): SleepGoals {
  return { bedTarget: null, phoneTarget: null };
}

function load(): SleepGoals {
  try {
    const raw = localStorage.getItem(SLEEP_GOALS_KEY);
    if (!raw) return defaultGoals();
    const o = JSON.parse(raw) as SleepGoals;
    return {
      bedTarget: typeof o.bedTarget === "string" ? o.bedTarget : null,
      phoneTarget: typeof o.phoneTarget === "string" ? o.phoneTarget : null,
    };
  } catch {
    return defaultGoals();
  }
}

function save(g: SleepGoals) {
  try {
    localStorage.setItem(SLEEP_GOALS_KEY, JSON.stringify(g));
  } catch {
    /* ignore */
  }
}

export function useSleepGoals() {
  const [goals, setGoals] = useState<SleepGoals>(() => load());

  useEffect(() => {
    save(goals);
  }, [goals]);

  const setBedTarget = useCallback((v: string | null) => {
    setGoals((g) => ({ ...g, bedTarget: v }));
  }, []);

  const setPhoneTarget = useCallback((v: string | null) => {
    setGoals((g) => ({ ...g, phoneTarget: v }));
  }, []);

  return { goals, setBedTarget, setPhoneTarget };
}
