import type { DayEntry } from "../../types";
import { diffMinutesHHMM, last7DaysISO, parseHM } from "../../utils/time";
import { weekdayLetterEn } from "../../utils/weekdayEn";

type Props = {
  byDate: Record<string, DayEntry>;
};

function formatAvgClock(minutes: number): string {
  const h = Math.floor(minutes / 60) % 24;
  const m = Math.round(minutes % 60);
  const d = new Date();
  d.setHours(h, m, 0, 0);
  return d.toLocaleTimeString("zh-CN", { hour: "numeric", minute: "2-digit" });
}

/** 离屏统计：放下手机时刻 + 床上使用手机时长 */
export function StatsScreenPanel({ byDate }: Props) {
  const days = last7DaysISO();
  let phoneSum = 0;
  let phoneN = 0;
  let screenSum = 0;
  let screenN = 0;
  const bars: number[] = [];

  for (const d of days) {
    const e = byDate[d];
    if (e?.phoneDown) {
      phoneSum += parseHM(e.phoneDown);
      phoneN++;
    }
    if (e?.bedTime && e?.phoneDown) {
      const m = diffMinutesHHMM(e.bedTime, e.phoneDown);
      screenSum += m;
      screenN++;
      bars.push(m);
    } else {
      bars.push(0);
    }
  }

  const avgPhone = phoneN > 0 ? phoneSum / phoneN : null;
  const avgScreen = screenN > 0 ? screenSum / screenN : null;
  const maxBar = Math.max(...bars, 1);

  return (
    <div className="space-y-4">
      <header>
        <h1 className="text-[22px] font-bold text-ios-label">离屏统计</h1>
        <p className="mt-1 text-[14px] text-ios-label-secondary">近 7 日放下手机与床上使用时长</p>
      </header>

      <div className="grid grid-cols-2 gap-3">
        <div className="lt-card-surface rounded-[var(--radius-card)] p-4 dark:bg-[var(--lt-card)]">
          <p className="text-[12px] text-ios-label-secondary">平均离屏时刻</p>
          <p className="mt-2 text-[22px] font-semibold tabular-nums">
            {avgPhone != null ? formatAvgClock(avgPhone) : "—"}
          </p>
        </div>
        <div className="lt-card-surface rounded-[var(--radius-card)] p-4 dark:bg-[var(--lt-card)]">
          <p className="text-[12px] text-ios-label-secondary">平均床上用手机</p>
          <p className="mt-2 text-[22px] font-semibold tabular-nums">
            {avgScreen != null ? `${Math.round(avgScreen)} 分钟` : "—"}
          </p>
          <p className="mt-1 text-[11px] text-ios-label-tertiary">上床 → 离屏</p>
        </div>
      </div>

      <div className="lt-card-surface rounded-[var(--radius-card)] p-4 dark:bg-[var(--lt-card)]">
        <p className="text-[14px] font-semibold text-ios-label">每日床上使用手机</p>
        <p className="mt-1 text-[12px] text-ios-label-tertiary">越短越好 · 需同时记录上床与离屏</p>
        <div className="mt-4 flex h-28 items-end justify-between gap-1 px-1">
          {days.map((d, i) => {
            const raw = bars[i]!;
            const px = raw > 0 && maxBar > 0 ? Math.round((raw / maxBar) * 92) : 0;
            return (
              <div key={d} className="flex h-full flex-1 flex-col items-center justify-end gap-1">
                <div
                  className="w-full max-w-[28px] rounded-t-md bg-[var(--lt-green)] opacity-90"
                  style={{ height: `${raw > 0 ? Math.max(px, 4) : 0}px` }}
                  title={raw > 0 ? `${raw} 分钟` : "无数据"}
                />
                <span className="text-[10px] text-ios-label-tertiary">{weekdayLetterEn(d)}</span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
