import { EveningFlowTimeline } from "../components/EveningFlowTimeline";
import { HabitFooterCards } from "../components/HabitFooterCards";
import { QuickActionsBar } from "../components/QuickActionsBar";
import { TodayStatusCard } from "../components/TodayStatusCard";
import { WelcomeBanner } from "../components/WelcomeBanner";
import type { SleepGoals } from "../hooks/useSleepGoals";
import type { DayEntry, TimeField } from "../types";
import { computeStreak } from "../utils/streak";

type Props = {
  nickname: string;
  todayISO: string;
  todayEntry: DayEntry;
  byDate: Record<string, DayEntry>;
  goals: SleepGoals;
  onTapField: (field: TimeField) => void;
  onOpenSettings: () => void;
  onConfigureBedGoal: () => void;
  onConfigurePhoneGoal: () => void;
  onClearTodayTimes: () => void;
};

/** 首页：欢迎 → 睡眠目标 → 快速操作 → 时间轴 → 今日概览 */
export function HomeView({
  nickname,
  todayISO,
  todayEntry,
  byDate,
  goals,
  onTapField,
  onOpenSettings,
  onConfigureBedGoal,
  onConfigurePhoneGoal,
  onClearTodayTimes,
}: Props) {
  const streak = computeStreak(byDate);

  return (
    <div className="space-y-5 pb-28 pt-1">
      <WelcomeBanner
        nickname={nickname}
        todayISO={todayISO}
        streak={streak}
        onOpenSettings={onOpenSettings}
      />

      <p className="px-0.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-ios-label-tertiary">
        早睡节律
      </p>

      <section className="space-y-2">
        <h2 className="px-0.5 text-[15px] font-semibold text-ios-label">睡眠目标</h2>
        <HabitFooterCards
          goals={goals}
          todayBed={todayEntry.bedTime}
          todayPhoneDown={todayEntry.phoneDown}
          onConfigureBed={onConfigureBedGoal}
          onConfigurePhone={onConfigurePhoneGoal}
        />
      </section>

      <QuickActionsBar onPick={onTapField} />
      <EveningFlowTimeline entry={todayEntry} onEdit={onTapField} onClearAll={onClearTodayTimes} />
      <TodayStatusCard entry={todayEntry} />
    </div>
  );
}
