import type { ReactNode } from "react";
import type { SleepGoals } from "../hooks/useSleepGoals";
import { formatClock } from "../utils/formatDisplay";
import { isActualNoLaterThanGoal } from "../utils/time";

type Props = {
  goals: SleepGoals;
  /** 今日时间记录中的实际上床时间 */
  todayBed: string | null;
  /** 今日时间记录中的实际放下手机时间 */
  todayPhoneDown: string | null;
  onConfigureBed: () => void;
  onConfigurePhone: () => void;
};

type CardTone = "neutral" | "success" | "miss";

function bedCardTone(goals: SleepGoals, todayBed: string | null): CardTone {
  if (!goals.bedTarget) return "neutral";
  if (!todayBed) return "neutral";
  return isActualNoLaterThanGoal(todayBed, goals.bedTarget) ? "success" : "miss";
}

function phoneCardTone(goals: SleepGoals, todayPhone: string | null): CardTone {
  if (!goals.phoneTarget) return "neutral";
  if (!todayPhone) return "neutral";
  return isActualNoLaterThanGoal(todayPhone, goals.phoneTarget) ? "success" : "miss";
}

function iconWrapClass(tone: CardTone): string {
  if (tone === "success") return "bg-[var(--lt-green-soft)] text-[var(--lt-green)]";
  if (tone === "miss") return "bg-ios-red/12 text-ios-red";
  return "bg-[var(--lt-track)] text-ios-label-secondary";
}

/** 单行内联：目标时刻紧凑高亮 */
function GoalTimeInline({ hm }: { hm: string }) {
  return (
    <span
      className="inline-flex shrink-0 items-baseline gap-1 rounded-lg border border-[var(--lt-blue)]/45 bg-gradient-to-br from-[var(--lt-blue)]/[0.14] to-sky-400/8 px-2 py-0.5 shadow-sm dark:border-sky-400/40 dark:from-sky-400/18 dark:to-transparent"
      title="长期目标时间"
    >
      <span className="text-[9px] font-extrabold uppercase leading-none tracking-[0.12em] text-[var(--lt-blue)] dark:text-sky-300">
        目标
      </span>
      <span className="text-[19px] font-bold tabular-nums leading-none tracking-tight text-[var(--lt-blue)] dark:text-sky-300 sm:text-[21px]">
        {formatClock(hm)}
      </span>
    </span>
  );
}

type GoalRowProps = {
  tone: CardTone;
  title: string;
  configured: boolean;
  targetHm: string | null;
  /** 第二行：实际记录与达标说明，完整展示可换行 */
  statusLine: string;
  met: boolean;
  onConfigure: () => void;
  icon: ReactNode;
};

function GoalHabitRow({ tone, title, configured, targetHm, statusLine, met, onConfigure, icon }: GoalRowProps) {
  return (
    <div className="lt-card-surface flex gap-2.5 rounded-[var(--radius-card)] px-3 py-2.5 dark:bg-[var(--lt-card)] sm:gap-3 sm:px-3.5 sm:py-3">
      <span
        className={`mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl sm:mt-1 sm:h-10 sm:w-10 ${iconWrapClass(tone)}`}
      >
        {icon}
      </span>

      <div className="min-w-0 flex-1 space-y-1.5">
        <div className="flex items-center justify-between gap-2">
          <div className="flex min-w-0 flex-1 flex-wrap items-center gap-x-2 gap-y-1">
            <span className="shrink-0 text-[14px] font-semibold leading-tight text-ios-label sm:text-[15px]">{title}</span>
            {configured && targetHm ? <GoalTimeInline hm={targetHm} /> : null}
          </div>
          <div className="flex shrink-0 items-center gap-1 sm:gap-1.5">
            {configured ? (
              <>
                {met ? (
                  <span
                    className="flex h-8 w-8 items-center justify-center rounded-full border-2 border-[var(--lt-green)] bg-[var(--lt-green)] text-white"
                    aria-hidden
                  >
                    <CheckIcon />
                  </span>
                ) : null}
                <button
                  type="button"
                  onClick={onConfigure}
                  className="whitespace-nowrap py-1 text-[13px] font-semibold text-[var(--lt-blue)] sm:text-[14px]"
                >
                  修改
                </button>
              </>
            ) : (
              <button
                type="button"
                onClick={onConfigure}
                className="shrink-0 rounded-full border border-[var(--lt-border)] bg-[var(--lt-card)] px-3 py-1.5 text-[13px] font-semibold text-ios-label shadow-sm dark:bg-[var(--lt-bg)] sm:px-3.5 sm:text-[14px]"
              >
                设置
              </button>
            )}
          </div>
        </div>
        <p className="text-[12px] leading-snug text-ios-label-secondary sm:text-[13px]">{statusLine}</p>
      </div>
    </div>
  );
}

/** 长期睡眠目标：首行标题+目标时刻+操作；第二行展示实际记录与说明 */
export function HabitFooterCards({
  goals,
  todayBed,
  todayPhoneDown,
  onConfigureBed,
  onConfigurePhone,
}: Props) {
  const bedConfigured = !!goals.bedTarget;
  const phoneConfigured = !!goals.phoneTarget;
  const bedTone = bedCardTone(goals, todayBed);
  const phoneTone = phoneCardTone(goals, todayPhoneDown);
  const bedMet = bedTone === "success";
  const phoneMet = phoneTone === "success";

  const bedStatusLine = !bedConfigured
    ? "先点右侧「设置」填写目标时刻，再在下方「时间记录」里填写今日实际上床时间，将与目标对比。"
    : !todayBed
      ? "待记录实际上床时间：请在下方「时间记录」中填写。"
      : bedMet
        ? `实际 ${formatClock(todayBed)} · 不晚于目标，已达成。`
        : `实际 ${formatClock(todayBed)} · 晚于目标。`;

  const phoneStatusLine = !phoneConfigured
    ? "先点右侧「设置」填写目标时刻，再在下方「时间记录」里填写今日放下手机时间，将与目标对比。"
    : !todayPhoneDown
      ? "待记录实际离屏时间：请在下方「时间记录」中填写。"
      : phoneMet
        ? `实际 ${formatClock(todayPhoneDown)} · 不晚于目标，已达成。`
        : `实际 ${formatClock(todayPhoneDown)} · 晚于目标。`;

  return (
    <div className="space-y-2.5">
      <GoalHabitRow
        tone={bedTone}
        title="上床目标"
        configured={bedConfigured}
        targetHm={goals.bedTarget}
        statusLine={bedStatusLine}
        met={bedMet}
        onConfigure={onConfigureBed}
        icon={<BedIcon />}
      />
      <GoalHabitRow
        tone={phoneTone}
        title="放下手机目标"
        configured={phoneConfigured}
        targetHm={goals.phoneTarget}
        statusLine={phoneStatusLine}
        met={phoneMet}
        onConfigure={onConfigurePhone}
        icon={<PhoneOffIcon />}
      />
    </div>
  );
}

function BedIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden>
      <path
        d="M4 14V8m16 6V9a2 2 0 00-2-2h-5M4 14h16v4H4v-4zm4-6h4"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
    </svg>
  );
}

function PhoneOffIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden>
      <path
        d="M8 3h8a2 2 0 012 2v4M6 21h12a2 2 0 002-2v-5M3 3l18 18"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function CheckIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden>
      <path d="M5 12l5 5L20 7" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
    </svg>
  );
}
