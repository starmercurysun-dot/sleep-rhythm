type Props = {
  open: boolean;
  onContinue: () => void;
};

/** 引导：从下班到离屏，专注早睡节律 */
export function OnboardingOverlay({ open, onContinue }: Props) {
  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-[100] flex flex-col bg-[var(--lt-bg)] px-6 pb-10 pt-[max(2rem,env(safe-area-inset-top))]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="onboarding-title"
    >
      <div className="flex flex-col items-center">
        <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-ios-label text-white">
          <MoonIcon />
        </div>
        <p className="mt-4 text-[13px] font-bold tracking-[0.35em] text-ios-label">SLEEP RHYTHM</p>
      </div>

      <button
        type="button"
        onClick={onContinue}
        className="mt-8 flex min-h-0 flex-1 flex-col items-center justify-center text-left outline-none focus-visible:ring-2 focus-visible:ring-ios-tint/40 focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--lt-bg)]"
      >
        <div className="relative flex h-52 w-52 items-center justify-center rounded-full bg-gradient-to-b from-sky-100/80 to-slate-100/50 dark:from-slate-800/80 dark:to-slate-900/50">
          <span className="text-7xl" aria-hidden>
            🌙
          </span>
        </div>
        <div className="mt-10 w-full max-w-sm text-center">
          <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-2xl border border-[var(--lt-border)] bg-[var(--lt-card)] shadow-sm">
            <ClockIcon />
          </div>
          <h1 id="onboarding-title" className="text-[24px] font-bold tracking-tight text-ios-label">
            记录今晚，早点休息
          </h1>
          <p className="mt-3 text-[15px] leading-relaxed text-ios-label-secondary">
            从下班、到家，到上床与放下手机，看清自己的睡前节奏。数据仅保存在本机，帮助你更早上床、少刷一会。
          </p>
          <p className="mt-4 text-[14px] font-medium text-ios-tint">点按此区域或下方按钮进入</p>
        </div>
      </button>

      <div className="space-y-3">
        <button
          type="button"
          onClick={onContinue}
          className="flex w-full items-center justify-center gap-2 rounded-[var(--radius-btn)] bg-ios-tint py-3.5 text-[16px] font-semibold text-white shadow-md dark:text-[var(--lt-bg)]"
        >
          开始记录
        </button>
        <button
          type="button"
          onClick={onContinue}
          className="flex w-full items-center justify-center gap-2 rounded-[var(--radius-btn)] border border-[var(--lt-border)] bg-[var(--lt-card)] py-3.5 text-[16px] font-semibold text-ios-label shadow-sm"
        >
          <span aria-hidden>🛏️</span>
          今晚就试一次
        </button>
      </div>
    </div>
  );
}

function MoonIcon() {
  return (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" aria-hidden>
      <path
        d="M21 14.5A8.5 8.5 0 0112.5 6 8.5 8.5 0 0021 14.5z"
        fill="currentColor"
        opacity=".95"
      />
    </svg>
  );
}

function ClockIcon() {
  return (
    <svg width="26" height="26" viewBox="0 0 24 24" fill="none" aria-hidden>
      <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.8" />
      <path d="M12 7v6l4 2" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}
