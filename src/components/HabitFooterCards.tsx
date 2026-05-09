import type { SleepGoals } from "../hooks/useSleepGoals";
import { formatClock } from "../utils/formatDisplay";

type Props = {
  goals: SleepGoals;
  onConfigureBed: () => void;
  onConfigurePhone: () => void;
};

/** 长期睡眠目标：设置一次后作为每日默认，可在时间轴中单独改当天 */
export function HabitFooterCards({ goals, onConfigureBed, onConfigurePhone }: Props) {
  const bedDone = !!goals.bedTarget;
  const phoneDone = !!goals.phoneTarget;

  return (
    <div className="space-y-3">
      <div className="lt-card-surface flex items-center justify-between gap-3 rounded-[var(--radius-card)] p-4 dark:bg-[var(--lt-card)]">
        <div className="flex min-w-0 items-center gap-3">
          <span
            className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl ${
              bedDone ? "bg-[var(--lt-green-soft)] text-[var(--lt-green)]" : "bg-[var(--lt-track)] text-ios-label-secondary"
            }`}
          >
            <BedIcon />
          </span>
          <div className="min-w-0">
            <p className="text-[16px] font-semibold text-ios-label">上床目标</p>
            <p className="mt-0.5 truncate text-[13px] text-ios-label-secondary">
              {bedDone ? formatClock(goals.bedTarget) : "设置后每日默认，可在下方时间轴改当天"}
            </p>
          </div>
        </div>
        <div className="flex shrink-0 items-center gap-2">
          {bedDone ? (
            <>
              <span
                className="flex h-9 w-9 items-center justify-center rounded-full border-2 border-[var(--lt-green)] bg-[var(--lt-green)] text-white"
                aria-hidden
              >
                <CheckIcon />
              </span>
              <button
                type="button"
                onClick={onConfigureBed}
                className="text-[14px] font-semibold text-[var(--lt-blue)]"
              >
                修改
              </button>
            </>
          ) : (
            <button
              type="button"
              onClick={onConfigureBed}
              className="shrink-0 rounded-full border border-[var(--lt-border)] bg-[var(--lt-card)] px-4 py-2 text-[14px] font-semibold text-ios-label shadow-sm dark:bg-[var(--lt-bg)]"
            >
              设置
            </button>
          )}
        </div>
      </div>

      <div className="lt-card-surface flex items-center justify-between gap-3 rounded-[var(--radius-card)] p-4 dark:bg-[var(--lt-card)]">
        <div className="flex min-w-0 items-center gap-3">
          <span
            className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl ${
              phoneDone ? "bg-[var(--lt-green-soft)] text-[var(--lt-green)]" : "bg-[var(--lt-track)] text-ios-label-secondary"
            }`}
          >
            <PhoneOffIcon />
          </span>
          <div className="min-w-0">
            <p className="text-[16px] font-semibold text-ios-label">放下手机目标</p>
            <p className="mt-0.5 truncate text-[13px] text-ios-label-secondary">
              {phoneDone ? formatClock(goals.phoneTarget) : "设置后每日默认，可在时间轴改当天"}
            </p>
          </div>
        </div>
        <div className="flex shrink-0 items-center gap-2">
          {phoneDone ? (
            <>
              <span
                className="flex h-9 w-9 items-center justify-center rounded-full border-2 border-[var(--lt-green)] bg-[var(--lt-green)] text-white"
                aria-hidden
              >
                <CheckIcon />
              </span>
              <button
                type="button"
                onClick={onConfigurePhone}
                className="text-[14px] font-semibold text-[var(--lt-blue)]"
              >
                修改
              </button>
            </>
          ) : (
            <button
              type="button"
              onClick={onConfigurePhone}
              className="shrink-0 rounded-full border border-[var(--lt-border)] bg-[var(--lt-card)] px-4 py-2 text-[14px] font-semibold text-ios-label shadow-sm dark:bg-[var(--lt-bg)]"
            >
              设置
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

function BedIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden>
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
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden>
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
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden>
      <path d="M5 12l5 5L20 7" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
    </svg>
  );
}
