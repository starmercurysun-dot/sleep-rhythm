import type { DayEntry } from "../../types";
import { diffMinutesHHMM, last7DaysISO, parseHM } from "../../utils/time";

type Props = {
  byDate: Record<string, DayEntry>;
};

function formatAvgBed(minutes: number): string {
  const h = Math.floor(minutes / 60) % 24;
  const m = Math.round(minutes % 60);
  const d = new Date();
  d.setHours(h, m, 0, 0);
  return d.toLocaleTimeString("zh-CN", { hour: "numeric", minute: "2-digit" });
}

/** 睡眠统计：就寝时刻 + 到家→上床准备时长 */
export function StatsSleepPanel({ byDate }: Props) {
  const days = last7DaysISO();
  let bedSum = 0;
  let bedN = 0;
  let prepSum = 0;
  let prepN = 0;
  for (const d of days) {
    const e = byDate[d];
    if (e?.bedTime) {
      bedSum += parseHM(e.bedTime);
      bedN++;
    }
    if (e?.homeArrival && e?.bedTime) {
      prepSum += diffMinutesHHMM(e.homeArrival, e.bedTime);
      prepN++;
    }
  }
  const avgBed = bedN > 0 ? bedSum / bedN : null;
  const avgPrep = prepN > 0 ? prepSum / prepN : null;

  const bedSeries = days.map((d) => {
    const t = byDate[d]?.bedTime;
    return t ? parseHM(t) : null;
  });

  const w = 300;
  const h = 100;
  const pad = { t: 12, b: 22, l: 8, r: 8 };
  const iw = w - pad.l - pad.r;
  const ih = h - pad.t - pad.b;
  const nums = bedSeries.filter((x): x is number => x != null);
  let min = nums.length ? Math.min(...nums) : 0;
  let max = nums.length ? Math.max(...nums) : 1;
  if (min === max) {
    min -= 30;
    max += 30;
  }
  let dPath = "";
  bedSeries.forEach((v, i) => {
    if (v == null) return;
    const x = pad.l + (i / Math.max(days.length - 1, 1)) * iw;
    const y = pad.t + ih - ((v - min) / (max - min)) * ih;
    dPath += dPath ? ` L ${x} ${y}` : `M ${x} ${y}`;
  });

  return (
    <div className="space-y-4">
      <header>
        <h1 className="text-[22px] font-bold text-ios-label">睡眠统计</h1>
        <p className="mt-1 text-[14px] text-ios-label-secondary">近 7 日就寝与睡前准备</p>
      </header>

      <div className="grid grid-cols-2 gap-3">
        <div className="lt-card-surface rounded-[var(--radius-card)] p-4 dark:bg-[var(--lt-card)]">
          <p className="text-[12px] text-ios-label-secondary">平均上床</p>
          <p className="mt-2 text-[22px] font-semibold tabular-nums">
            {avgBed != null ? formatAvgBed(avgBed) : "—"}
          </p>
        </div>
        <div className="lt-card-surface rounded-[var(--radius-card)] p-4 dark:bg-[var(--lt-card)]">
          <p className="text-[12px] text-ios-label-secondary">平均睡前准备</p>
          <p className="mt-2 text-[22px] font-semibold tabular-nums">
            {avgPrep != null ? `${Math.round(avgPrep)} 分钟` : "—"}
          </p>
          <p className="mt-1 text-[11px] text-ios-label-tertiary">到家 → 上床</p>
        </div>
      </div>

      <div className="lt-card-surface rounded-[var(--radius-card)] p-4 dark:bg-[var(--lt-card)]">
        <p className="text-[14px] font-semibold text-ios-label">上床时间走势</p>
        <svg viewBox={`0 0 ${w} ${h}`} className="mt-3 w-full" role="img" aria-label="上床走势">
          {dPath ? (
            <path
              d={dPath}
              fill="none"
              stroke="var(--lt-blue)"
              strokeWidth="2.5"
              strokeLinecap="round"
            />
          ) : (
            <text x="150" y="55" textAnchor="middle" fill="var(--lt-muted)" style={{ fontSize: "12px" }}>
              暂无上床记录
            </text>
          )}
        </svg>
      </div>
    </div>
  );
}
