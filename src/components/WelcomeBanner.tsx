import { getGreeting } from "../utils/greeting";
import { formatChineseLongDate } from "../utils/formatDisplay";

type Props = {
  nickname: string;
  todayISO: string;
  streak: number;
  onOpenSettings: () => void;
};

/** PRD §7：顶部欢迎区域 — 日期、昵称、问候语 */
export function WelcomeBanner({ nickname, todayISO, streak, onOpenSettings }: Props) {
  const greeting = getGreeting();

  return (
    <header className="flex items-start justify-between gap-3">
      <div className="min-w-0">
        <p className="text-[22px] font-semibold leading-snug tracking-tight text-ios-label">
          {greeting}，{nickname}
        </p>
        <p className="mt-1.5 text-[14px] font-medium text-ios-label-secondary">
          {formatChineseLongDate(todayISO)}
        </p>
        <p className="mt-1 text-[13px] text-ios-label-tertiary">
          {streak > 0 ? `已连续记录 ${streak} 天` : "今晚开始，记下睡前节奏"}
        </p>
      </div>
      <button
        type="button"
        onClick={onOpenSettings}
        className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[var(--lt-border)] bg-[var(--lt-card)] text-ios-label shadow-sm transition active:scale-95 dark:bg-[var(--lt-card)]"
        aria-label="打开设置"
      >
        <GearIcon />
      </button>
    </header>
  );
}

function GearIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden>
      <path
        d="M12 15a3 3 0 100-6 3 3 0 000 6z"
        stroke="currentColor"
        strokeWidth="1.8"
      />
      <path
        d="M19.4 15a1.65 1.65 0 00.33 1.82l.06.06a2 2 0 010 2.83 2 2 0 01-2.83 0l-.06-.06a1.65 1.65 0 00-1.82-.33 1.65 1.65 0 00-1 1.51V21a2 2 0 01-4 0v-.09A1.65 1.65 0 009 19.4a1.65 1.65 0 00-1.82.33l-.06.06a2 2 0 01-2.83 0 2 2 0 010-2.83l.06-.06a1.65 1.65 0 00.33-1.82 1.65 1.65 0 00-1.51-1H3a2 2 0 010-4h.09A1.65 1.65 0 004.6 9a1.65 1.65 0 00-.33-1.82l-.06-.06a2 2 0 010-2.83 2 2 0 012.83 0l.06.06A1.65 1.65 0 009 4.6a1.65 1.65 0 001-1.51V3a2 2 0 014 0v.09a1.65 1.65 0 001.51 1 1.65 1.65 0 001.82-.33l.06-.06a2 2 0 012.83 0 2 2 0 010 2.83l-.06.06a1.65 1.65 0 00-.33 1.82V9c.26.604.852.997 1.51 1H21a2 2 0 010 4h-.09a1.65 1.65 0 00-1.51 1z"
        stroke="currentColor"
        strokeWidth="1.3"
        strokeLinejoin="round"
      />
    </svg>
  );
}
