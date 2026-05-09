import { GlassCard } from "./GlassCard";
import type { DayEntry } from "../types";
import { last7DaysISO, parseHM } from "../utils/time";
import { weekdayLetterEn } from "../utils/weekdayEn";

type Props = {
  byDate: Record<string, DayEntry>;
};

/** Mini line chart */
function LineTrend({
  title,
  subtitle,
  colorVar,
  labels,
  values,
  formatY,
}: {
  title: string;
  subtitle: string;
  colorVar: string;
  labels: string[];
  values: (number | null)[];
  formatY: (n: number) => string;
}) {
  const w = 320;
  const h = 120;
  const pad = { top: 14, right: 8, bottom: 28, left: 8 };
  const innerW = w - pad.left - pad.right;
  const innerH = h - pad.top - pad.bottom;

  const nums = values.filter((x): x is number => x != null && Number.isFinite(x));
  let min = nums.length ? Math.min(...nums) : 0;
  let max = nums.length ? Math.max(...nums) : 1;
  if (min === max) {
    min -= 1;
    max += 1;
  }

  const pts = values.map((v, i) => {
    if (v == null || !Number.isFinite(v)) return null;
    const x = pad.left + (i / Math.max(values.length - 1, 1)) * innerW;
    const y = pad.top + innerH - ((v - min) / (max - min)) * innerH;
    return { x, y };
  });

  let d = "";
  for (let i = 0; i < pts.length; i++) {
    const p = pts[i];
    if (!p) continue;
    const prev = i > 0 ? pts[i - 1] : null;
    if (!prev) d += (d ? " " : "") + `M ${p.x} ${p.y}`;
    else d += ` L ${p.x} ${p.y}`;
  }

  return (
    <GlassCard padding="p-5">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-[13px] font-medium uppercase tracking-wider text-ios-label-secondary">
            {subtitle}
          </p>
          <h3 className="mt-1 text-lg font-semibold">{title}</h3>
        </div>
      </div>
      <div className="mt-4 overflow-x-auto">
        <svg
          width="100%"
          viewBox={`0 0 ${w} ${h}`}
          className="min-h-[120px]"
          preserveAspectRatio="xMidYMid meet"
          role="img"
          aria-label={title}
        >
          {d ? (
            <path
              d={d}
              fill="none"
              stroke={colorVar}
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          ) : null}
          {pts.map((p, i) =>
            p ? (
              <circle key={i} cx={p.x} cy={p.y} r="4" fill="var(--lt-card)" stroke={colorVar} strokeWidth="2" />
            ) : null
          )}
          {labels.map((lb, i) => {
            const x = pad.left + (i / Math.max(labels.length - 1, 1)) * innerW;
            return (
              <text
                key={lb + i}
                x={x}
                y={h - 8}
                textAnchor="middle"
                className="fill-ios-label-tertiary text-[10px]"
                style={{ fontSize: "10px" }}
              >
                {lb}
              </text>
            );
          })}
        </svg>
      </div>
      <p className="mt-2 text-center text-[12px] text-ios-label-tertiary">
        {nums.length === 0 ? "暂无数据，开始记录后将显示趋势" : `区间 ${formatY(min)} – ${formatY(max)}`}
      </p>
    </GlassCard>
  );
}

export function WeekCharts({ byDate }: Props) {
  const days = last7DaysISO();

  const workVals: (number | null)[] = days.map((d) => {
    const t = byDate[d]?.workEnd;
    return t ? parseHM(t) : null;
  });

  const bedVals: (number | null)[] = days.map((d) => {
    const t = byDate[d]?.bedTime;
    return t ? parseHM(t) : null;
  });

  const labels = days.map((d) => weekdayLetterEn(d));

  const formatClock = (m: number) => {
    const h = Math.floor(m / 60);
    const mm = m % 60;
    return `${h}:${String(mm).padStart(2, "0")}`;
  };

  return (
    <div className="space-y-4">
      <LineTrend
        title="下班时间"
        subtitle="本周趋势"
        colorVar="var(--ios-chart-work)"
        labels={labels}
        values={workVals}
        formatY={formatClock}
      />
      <LineTrend
        title="上床时间"
        subtitle="本周趋势 · 越早越好"
        colorVar="var(--lt-green)"
        labels={labels}
        values={bedVals}
        formatY={formatClock}
      />
    </div>
  );
}
