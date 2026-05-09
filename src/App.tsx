import { useCallback, useEffect, useMemo, useState } from "react";
import { OnboardingOverlay } from "./components/OnboardingOverlay";
import { TabBar, type TabId } from "./components/TabBar";
import { TimePickerSheet } from "./components/TimePickerSheet";
import { useLifeTracker } from "./hooks/useLifeTracker";
import { useProfile } from "./hooks/useProfile";
import { SLEEP_GOALS_KEY, useSleepGoals } from "./hooks/useSleepGoals";
import type { TimeField } from "./types";
import { STORAGE_KEY } from "./types";
import { applyBackupFromParsed, GOAL_DAY_SYNC_PREFIX } from "./utils/backup";
import { HomeView } from "./views/HomeView";
import { ProfileView } from "./views/ProfileView";
import { StatsView } from "./views/StatsView";

const THEME_KEY = "life-tracker-theme";
const ONBOARDING_KEY = "life-tracker-onboarding-done";
const NOTIFY_KEY = "life-tracker-notify-v1";

type PickerSource =
  | { kind: "timeline"; field: TimeField }
  | { kind: "goalBed" }
  | { kind: "goalPhone" };

export default function App() {
  const { byDate, todayISO, todayEntry, setField, getOrCreate, clearDayTimes } = useLifeTracker();
  const { goals, setBedTarget, setPhoneTarget } = useSleepGoals();
  const { profile, setProfile } = useProfile();
  const [tab, setTab] = useState<TabId>("home");
  const [pickerSource, setPickerSource] = useState<PickerSource | null>(null);

  const [notifyOn, setNotifyOn] = useState(() => {
    try {
      return localStorage.getItem(NOTIFY_KEY) !== "0";
    } catch {
      return true;
    }
  });

  const [onboardingDone, setOnboardingDone] = useState(() => {
    try {
      return localStorage.getItem(ONBOARDING_KEY) === "1";
    } catch {
      return true;
    }
  });

  const [dark, setDark] = useState(() => {
    try {
      const s = localStorage.getItem(THEME_KEY);
      if (s === "dark") return true;
      if (s === "light") return false;
    } catch {
      /* ignore */
    }
    return window.matchMedia("(prefers-color-scheme: dark)").matches;
  });

  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
    try {
      localStorage.setItem(THEME_KEY, dark ? "dark" : "light");
    } catch {
      /* ignore */
    }
  }, [dark]);

  useEffect(() => {
    try {
      localStorage.setItem(NOTIFY_KEY, notifyOn ? "1" : "0");
    } catch {
      /* ignore */
    }
  }, [notifyOn]);

  /**
   * 每个「日历日」在当前浏览器会话内仅尝试一次：把长期目标写入当日空字段。
   * 同一天内用户若清空时间轴，不会再自动回填，直至次日或新开会话。
   */
  useEffect(() => {
    const flagKey = `${GOAL_DAY_SYNC_PREFIX}${todayISO}`;
    try {
      if (sessionStorage.getItem(flagKey)) return;
    } catch {
      return;
    }

    const e = getOrCreate(todayISO);
    if (goals.bedTarget && !e.bedTime) {
      setField(todayISO, "bedTime", goals.bedTarget);
    }
    if (goals.phoneTarget && !e.phoneDown) {
      setField(todayISO, "phoneDown", goals.phoneTarget);
    }

    try {
      sessionStorage.setItem(flagKey, "1");
    } catch {
      /* ignore */
    }
  }, [todayISO, goals.bedTarget, goals.phoneTarget, getOrCreate, setField]);

  const pickerField: TimeField | null =
    pickerSource?.kind === "timeline"
      ? pickerSource.field
      : pickerSource?.kind === "goalBed"
        ? "bedTime"
        : pickerSource?.kind === "goalPhone"
          ? "phoneDown"
          : null;

  const initialPicker = useMemo(() => {
    if (!pickerSource || !pickerField) return "";
    if (pickerSource.kind === "timeline") {
      return getOrCreate(todayISO)[pickerSource.field] ?? "";
    }
    if (pickerSource.kind === "goalBed") return goals.bedTarget ?? "";
    return goals.phoneTarget ?? "";
  }, [pickerSource, pickerField, getOrCreate, todayISO, goals.bedTarget, goals.phoneTarget]);

  const pickerSheetSubtitle =
    pickerSource?.kind === "goalBed" || pickerSource?.kind === "goalPhone"
      ? "长期目标 · 每日自动沿用"
      : "记录时间";

  const openTimelinePicker = useCallback((field: TimeField) => {
    setPickerSource({ kind: "timeline", field });
  }, []);

  const finishOnboarding = useCallback(() => {
    try {
      localStorage.setItem(ONBOARDING_KEY, "1");
    } catch {
      /* ignore */
    }
    setOnboardingDone(true);
  }, []);

  const clearAll = useCallback(() => {
    localStorage.removeItem(STORAGE_KEY);
    localStorage.removeItem(SLEEP_GOALS_KEY);
    window.location.reload();
  }, []);

  const handlePickerConfirm = useCallback(
    (field: TimeField, value: string) => {
      if (!pickerSource) return;
      if (pickerSource.kind === "timeline") {
        setField(todayISO, field, value);
        return;
      }

      const todayE = getOrCreate(todayISO);

      if (pickerSource.kind === "goalBed") {
        const prev = goals.bedTarget;
        setBedTarget(value);
        if (todayE.bedTime === null || todayE.bedTime === prev) {
          setField(todayISO, "bedTime", value);
        }
        return;
      }

      if (pickerSource.kind === "goalPhone") {
        const prev = goals.phoneTarget;
        setPhoneTarget(value);
        if (todayE.phoneDown === null || todayE.phoneDown === prev) {
          setField(todayISO, "phoneDown", value);
        }
      }
    },
    [getOrCreate, goals.bedTarget, goals.phoneTarget, pickerSource, setBedTarget, setField, setPhoneTarget, todayISO]
  );

  const handlePickerClear = useCallback(
    (field: TimeField) => {
      if (!pickerSource) return;
      if (pickerSource.kind === "timeline") {
        setField(todayISO, field, null);
        return;
      }

      const todayE = getOrCreate(todayISO);

      if (pickerSource.kind === "goalBed") {
        const prev = goals.bedTarget;
        setBedTarget(null);
        if (todayE.bedTime === null || todayE.bedTime === prev) {
          setField(todayISO, "bedTime", null);
        }
        return;
      }

      if (pickerSource.kind === "goalPhone") {
        const prev = goals.phoneTarget;
        setPhoneTarget(null);
        if (todayE.phoneDown === null || todayE.phoneDown === prev) {
          setField(todayISO, "phoneDown", null);
        }
      }
    },
    [getOrCreate, goals.bedTarget, goals.phoneTarget, pickerSource, setBedTarget, setField, setPhoneTarget, todayISO]
  );

  const clearTodayTimes = useCallback(() => {
    if (!window.confirm("确定清除今日已填写的全部时间？")) return;
    clearDayTimes(todayISO);
  }, [clearDayTimes, todayISO]);

  const editProfile = useCallback(() => {
    const name = window.prompt("显示名称", profile.displayName);
    if (name === null) return;
    const email = window.prompt("邮箱", profile.email);
    if (email === null) return;
    setProfile({
      displayName: name.trim() || profile.displayName,
      email: email.trim() || profile.email,
    });
  }, [profile.displayName, profile.email, setProfile]);

  const exportData = useCallback(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      const payload = {
        app: "早睡节律",
        version: "1.0.0",
        exportedAt: new Date().toISOString(),
        profile,
        sleepGoals: goals,
        records: raw ? JSON.parse(raw) : {},
      };
      const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `life-tracker-export-${todayISO}.json`;
      a.click();
      URL.revokeObjectURL(url);
    } catch {
      window.alert("导出失败，请稍后重试");
    }
  }, [profile, todayISO, goals]);

  const importBackup = useCallback(async (file: File) => {
    if (
      !window.confirm(
        "导入将覆盖本地「每日记录」，并用备份中的 profile、sleepGoals（若存在）覆盖当前设置。是否继续？"
      )
    ) {
      return;
    }
    let text: string;
    try {
      text = await file.text();
    } catch {
      window.alert("无法读取文件");
      return;
    }
    let parsed: unknown;
    try {
      parsed = JSON.parse(text);
    } catch {
      window.alert("不是有效的 JSON");
      return;
    }
    const result = applyBackupFromParsed(parsed);
    if (!result.ok) {
      window.alert(result.message);
      return;
    }
    window.alert("导入成功，页面即将刷新");
    window.location.reload();
  }, []);

  return (
    <div className="relative min-h-[100dvh] min-h-screen bg-[var(--lt-bg)]">
      <main
        key={tab}
        className="tab-panel app-safe-top relative z-10 mx-auto min-h-full w-full max-w-[430px] px-4 pb-6"
      >
        {tab === "home" && (
          <HomeView
            nickname={profile.displayName}
            todayISO={todayISO}
            todayEntry={todayEntry}
            byDate={byDate}
            goals={goals}
            onTapField={openTimelinePicker}
            onOpenSettings={() => setTab("me")}
            onConfigureBedGoal={() => setPickerSource({ kind: "goalBed" })}
            onConfigurePhoneGoal={() => setPickerSource({ kind: "goalPhone" })}
            onClearTodayTimes={clearTodayTimes}
          />
        )}
        {tab === "stats" && <StatsView byDate={byDate} />}
        {tab === "me" && (
          <ProfileView
            dark={dark}
            notifyOn={notifyOn}
            onToggleNotify={() => setNotifyOn((v) => !v)}
            onToggleDark={() => setDark((d) => !d)}
            onClearAll={clearAll}
            onExportData={exportData}
            onImportBackup={importBackup}
            profile={profile}
            onEditProfile={editProfile}
            onClose={() => setTab("home")}
          />
        )}
      </main>

      {!onboardingDone ? <OnboardingOverlay open onContinue={finishOnboarding} /> : null}

      <TabBar active={tab} onChange={setTab} />

      <TimePickerSheet
        open={pickerSource !== null}
        field={pickerField}
        initial={initialPicker}
        sheetSubtitle={pickerSheetSubtitle}
        onClose={() => setPickerSource(null)}
        onConfirm={handlePickerConfirm}
        onClear={handlePickerClear}
      />
    </div>
  );
}
