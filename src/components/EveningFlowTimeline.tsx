import type { DayEntry, TimeField } from "../types";
import { TIME_LABELS } from "../types";
import { formatClock } from "../utils/formatDisplay";

const STEP_FIELDS: TimeField[] = ["workEnd", "homeArrival", "bedTime", "phoneDown"];

type Props = {
  entry: DayEntry;
  onEdit: (field: TimeField) => void;
  onClearAll: () => void;
};

function hasAnyRecordedTime(e: DayEntry): boolean {
  return !!(e.workEnd || e.homeArrival || e.bedTime || e.phoneDown);
}

export function EveningFlowTimeline({ entry, onEdit, onClearAll }: Props) {
  const canClear = hasAnyRecordedTime(entry);

  return (
    <section className="lt-card-surface rounded-[var(--radius-card)] p-5 dark:bg-[var(--lt-card)]">
      <div className="flex items-start justify-between gap-3">
        <h2 className="text-[17px] font-semibold tracking-tight text-ios-label">时间记录</h2>
        <button
          type="button"
          onClick={onClearAll}
          disabled={!canClear}
          className="shrink-0 rounded-[var(--radius-input)] px-2 py-1 text-[13px] font-semibold text-ios-red transition enabled:hover:bg-ios-red/10 enabled:active:bg-ios-red/15 disabled:cursor-not-allowed disabled:opacity-35"
        >
          一键清除
        </button>
      </div>
      <ul className="relative mt-6 space-y-0">
        {STEP_FIELDS.map((field, index) => {
          const val = entry[field];
          const label = TIME_LABELS[field];
          const isLast = index === STEP_FIELDS.length - 1;
          const filled = !!val;
          return (
            <li key={field} className="relative flex gap-4">
              <div className="flex w-5 shrink-0 flex-col items-center">
                <span
                  className={`relative z-[1] mt-0.5 h-3 w-3 shrink-0 rounded-full border-2 ${
                    filled
                      ? "border-[var(--lt-green)] bg-[var(--lt-green)]"
                      : "border-ios-label bg-transparent"
                  }`}
                />
                {!isLast ? (
                  <span
                    className="mt-1 w-px flex-1 min-h-[40px] bg-[var(--lt-track)] dark:bg-white/10"
                    aria-hidden
                  />
                ) : null}
              </div>
              <div
                className={`flex min-w-0 flex-1 items-start justify-between gap-3 ${
                  isLast ? "pb-0" : "pb-8"
                }`}
              >
                <div className="min-w-0">
                  <p className="text-[14px] font-medium text-ios-label-secondary">{label}</p>
                  <p className="mt-0.5 text-[18px] font-semibold tabular-nums text-ios-label">
                    {formatClock(val)}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => onEdit(field)}
                  className="shrink-0 rounded-[var(--radius-input)] p-2 text-ios-label-secondary transition hover:bg-black/[0.04] active:bg-black/[0.06] dark:hover:bg-white/[0.06]"
                  aria-label={`编辑 ${label}`}
                >
                  <EditCalIcon />
                </button>
              </div>
            </li>
          );
        })}
      </ul>
    </section>
  );
}

function EditCalIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden>
      <rect x="4" y="5" width="16" height="15" rx="2" stroke="currentColor" strokeWidth="1.5" />
      <path d="M8 3v4M16 3v4M4 11h16" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      <path
        d="M14 14l2 2 4-4"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
