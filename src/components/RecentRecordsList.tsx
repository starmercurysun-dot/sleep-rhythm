import type { DayEntry } from "../types";
import { diffMinutesHHMM } from "../utils/time";
import { formatClock } from "../utils/formatDisplay";

function formatRecordRowDate(iso: string): string {
  const [y, m, d] = iso.split("-").map(Number);
  const dt = new Date(y, m - 1, d);
  return dt.toLocaleDateString("en-US", {
    weekday: "short",
    month: "short",
    day: "numeric",
  });
}

type Props = {
  daysNewestFirst: string[];
  byDate: Record<string, DayEntry>;
};

export function RecentRecordsList({ daysNewestFirst, byDate }: Props) {
  return (
    <section>
      <div className="mb-3 flex items-center justify-between px-0.5">
        <h3 className="text-[17px] font-semibold text-ios-label">最近记录</h3>
        <span className="text-[14px] font-medium text-[var(--lt-blue)]">全部</span>
      </div>
      <ul className="space-y-2">
        {daysNewestFirst.map((iso) => {
          const e = byDate[iso];
          let commute = "—";
          if (e?.workEnd && e?.homeArrival) {
            const m = diffMinutesHHMM(e.workEnd, e.homeArrival);
            commute = `${m}m`;
          }
          let wind = "—";
          if (e?.bedTime && e?.phoneDown) {
            wind = `${diffMinutesHHMM(e.bedTime, e.phoneDown)}m`;
          }
          const bed = e?.bedTime ? formatClock(e.bedTime) : "—";
          const phone = e?.phoneDown ? formatClock(e.phoneDown) : "—";
          return (
            <li key={iso}>
              <button
                type="button"
                className="flex w-full items-center justify-between gap-3 rounded-[18px] border border-[var(--lt-border)] bg-[var(--lt-card)] px-4 py-3.5 text-left shadow-sm transition active:bg-black/[0.03] dark:bg-[var(--lt-card)]"
              >
                <div>
                  <p className="text-[15px] font-semibold text-ios-label">
                    {formatRecordRowDate(iso)}
                  </p>
                  <p className="mt-1 text-[13px] text-ios-label-secondary">
                    <span className="mr-2">通勤 {commute}</span>
                    <span className="text-[var(--lt-green)]">床上 {wind}</span>
                  </p>
                </div>
                <div className="flex shrink-0 items-center gap-2">
                  <div className="text-right">
                    <p className="text-[14px] font-semibold tabular-nums text-[var(--lt-blue)]">{bed}</p>
                    <p className="text-[12px] font-medium tabular-nums text-ios-label-secondary">{phone}</p>
                  </div>
                  <Chevron />
                </div>
              </button>
            </li>
          );
        })}
      </ul>
    </section>
  );
}

function Chevron() {
  return (
    <svg width="8" height="14" viewBox="0 0 24 24" className="text-ios-label-tertiary" aria-hidden>
      <path
        d="M9 6l6 6-6 6"
        stroke="currentColor"
        strokeWidth="2"
        fill="none"
        strokeLinecap="round"
      />
    </svg>
  );
}
