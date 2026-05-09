import { useMemo, useState } from "react";
import { RecentRecordsList } from "../components/RecentRecordsList";
import { StatsScreenPanel } from "../components/stats/StatsScreenPanel";
import { StatsSleepPanel } from "../components/stats/StatsSleepPanel";
import { WindDownAreaChart } from "../components/WindDownAreaChart";
import { WeekCharts } from "../components/WeekCharts";
import { YearlyAnalyticsPanel } from "../components/YearlyAnalyticsPanel";
import type { DayEntry } from "../types";
import { formatWeekRangeLabel } from "../utils/formatDisplay";
import { diffMinutesHHMM, last7DaysISO, parseHM, previous7DaysISO } from "../utils/time";
import { weekdayLetterEn } from "../utils/weekdayEn";

type Props = {
  byDate: Record<string, DayEntry>;
};

type Segment = "week" | "month" | "sleep" | "screen";

function avgBedMinutes(days: string[], byDate: Record<string, DayEntry>): number | null {
  let s = 0;
  let n = 0;
  for (const d of days) {
    const t = byDate[d]?.bedTime;
    if (t) {
      s += parseHM(t);
      n++;
    }
  }
  return n > 0 ? s / n : null;
}

function avgBedToPhoneMinutes(days: string[], byDate: Record<string, DayEntry>): number | null {
  let s = 0;
  let n = 0;
  for (const d of days) {
    const e = byDate[d];
    if (e?.bedTime && e?.phoneDown) {
      s += diffMinutesHHMM(e.bedTime, e.phoneDown);
      n++;
    }
  }
  return n > 0 ? s / n : null;
}

function formatAvgBed(minutes: number): string {
  const h = Math.floor(minutes / 60) % 24;
  const m = Math.round(minutes % 60);
  const d = new Date();
  d.setHours(h, m, 0, 0);
  return d.toLocaleTimeString("zh-CN", { hour: "numeric", minute: "2-digit" });
}

const SEG_LABELS: { id: Segment; label: string }[] = [
  { id: "week", label: "周趋势" },
  { id: "month", label: "月趋势" },
  { id: "sleep", label: "睡眠" },
  { id: "screen", label: "离屏" },
];

/** 统计页：节律 / 睡眠 / 离屏一致围绕「早睡与离屏」 */
export function StatsView({ byDate }: Props) {
  const [segment, setSegment] = useState<Segment>("week");

  const days = last7DaysISO();
  const prevDays = previous7DaysISO();
  const rangeLabel = formatWeekRangeLabel(days);

  const windVals: (number | null)[] = useMemo(
    () =>
      days.map((d) => {
        const e = byDate[d];
        if (!e?.bedTime || !e?.phoneDown) return null;
        return diffMinutesHHMM(e.bedTime, e.phoneDown);
      }),
    [byDate, days]
  );

  const labels = days.map((d) => weekdayLetterEn(d));

  const currBed = avgBedMinutes(days, byDate);
  const prevBed = avgBedMinutes(prevDays, byDate);
  const bedEarlier = currBed != null && prevBed != null ? currBed < prevBed : null;

  const currWind = avgBedToPhoneMinutes(days, byDate);
  const prevWind = avgBedToPhoneMinutes(prevDays, byDate);
  const pctBetterVsLastWeek =
    currWind != null && prevWind != null && prevWind > 0
      ? Math.round(((prevWind - currWind) / prevWind) * 100)
      : null;

  const recentDays = [...days].reverse();

  return (
    <div className="space-y-5 pb-28 pt-0">
      <div className="grid grid-cols-4 gap-1.5 rounded-[var(--radius-btn)] bg-[var(--lt-track)] p-1 dark:bg-white/[0.06]">
        {SEG_LABELS.map(({ id, label }) => (
          <button
            key={id}
            type="button"
            onClick={() => setSegment(id)}
            className={`rounded-[12px] py-2 text-[12px] font-semibold leading-tight transition ${
              segment === id
                ? "bg-[var(--lt-card)] text-ios-label shadow-sm dark:bg-[var(--lt-card)]"
                : "text-ios-label-secondary"
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      {segment === "month" && (
        <div className="space-y-3">
          <header>
            <h1 className="text-[22px] font-bold text-ios-label">月趋势</h1>
            <p className="mt-1 text-[14px] text-ios-label-secondary">上床节律与离屏年度一览</p>
          </header>
          <YearlyAnalyticsPanel byDate={byDate} />
        </div>
      )}

      {segment === "sleep" && <StatsSleepPanel byDate={byDate} />}

      {segment === "screen" && <StatsScreenPanel byDate={byDate} />}

      {segment === "week" && (
        <>
          <header className="flex items-start justify-between gap-3">
            <div>
              <h1 className="text-[22px] font-bold tracking-tight text-ios-label">周趋势</h1>
              <p className="mt-1 text-[14px] text-ios-label-secondary">{rangeLabel}</p>
            </div>
            <button
              type="button"
              className="rounded-[var(--radius-input)] p-2 text-ios-label-secondary"
              aria-label="筛选"
            >
              <FilterIcon />
            </button>
          </header>

          <div className="grid grid-cols-2 gap-3">
            <div className="lt-card-surface rounded-[var(--radius-card)] p-4 dark:bg-[var(--lt-card)]">
              <p className="text-[12px] font-medium text-ios-label-secondary">平均上床</p>
              <div className="mt-2 flex items-end gap-2">
                <span className="text-[22px] font-semibold tabular-nums">
                  {currBed != null ? formatAvgBed(currBed) : "—"}
                </span>
                {bedEarlier != null && (
                  <span
                    className={`flex items-center text-[13px] font-semibold ${
                      bedEarlier ? "text-[var(--lt-green)]" : "text-ios-red"
                    }`}
                  >
                    {bedEarlier ? "更早" : "更晚"}
                  </span>
                )}
              </div>
            </div>
            <div className="lt-card-surface rounded-[var(--radius-card)] p-4 dark:bg-[var(--lt-card)]">
              <p className="text-[12px] font-medium text-ios-label-secondary">平均床上用手机</p>
              <div className="mt-2 flex items-end gap-2">
                <span className="text-[22px] font-semibold tabular-nums">
                  {currWind != null ? `${Math.round(currWind)} 分钟` : "—"}
                </span>
                {pctBetterVsLastWeek != null && (
                  <span
                    className={`text-[13px] font-semibold ${
                      pctBetterVsLastWeek >= 0 ? "text-[var(--lt-green)]" : "text-ios-red"
                    }`}
                  >
                    {pctBetterVsLastWeek >= 0 ? "↓" : "↑"} {Math.abs(pctBetterVsLastWeek)}%
                  </span>
                )}
              </div>
            </div>
          </div>

          <section className="space-y-2">
            <h2 className="px-0.5 text-[15px] font-semibold text-ios-label">近 7 日走势</h2>
            <p className="px-0.5 text-[13px] text-ios-label-secondary">
              下班与上床时刻（折线）；下方为床上使用手机时长（面积）
            </p>
            <WeekCharts byDate={byDate} />
          </section>

          <WindDownAreaChart labels={labels} values={windVals} pctBetterVsLastWeek={pctBetterVsLastWeek} />

          <RecentRecordsList daysNewestFirst={recentDays} byDate={byDate} />
        </>
      )}
    </div>
  );
}

function FilterIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden>
      <path
        d="M4 6h16M7 12h10M10 18h4"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
      <circle cx="18" cy="6" r="1.5" fill="currentColor" />
      <circle cx="12" cy="12" r="1.5" fill="currentColor" />
      <circle cx="8" cy="18" r="1.5" fill="currentColor" />
    </svg>
  );
}
