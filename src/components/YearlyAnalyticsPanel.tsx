import type { DayEntry } from "../types";
import { computeStreak } from "../utils/streak";
import { addDaysISO, parseHM, todayISO } from "../utils/time";
import { formatClock } from "../utils/formatDisplay";

type Props = {
  byDate: Record<string, DayEntry>;
};

function dayCompleteness(e?: DayEntry): number {
  if (!e) return 0;
  let n = 0;
  if (e.workEnd) n++;
  if (e.homeArrival) n++;
  if (e.bedTime) n++;
  if (e.phoneDown) n++;
  return n;
}

/** 最近 56 天热力：单日填写项越多颜色越深 */
export function YearlyAnalyticsPanel({ byDate }: Props) {
  const streak = computeStreak(byDate);
  const today = todayISO();
  const year = new Date().getFullYear();

  let bedSum = 0;
  let bedCnt = 0;
  Object.entries(byDate).forEach(([iso, e]) => {
    if (!iso.startsWith(String(year))) return;
    if (e?.bedTime) {
      bedSum += parseHM(e.bedTime);
      bedCnt++;
    }
  });
  const avgBedYear = bedCnt > 0 ? bedSum / bedCnt : null;

  const heatCells: { iso: string; level: number }[] = [];
  for (let i = -55; i <= 0; i++) {
    const iso = addDaysISO(today, i);
    const e = byDate[iso];
    const score = dayCompleteness(e);
    const level = Math.min(3, score);
    heatCells.push({ iso, level });
  }

  const months = ["J", "F", "M", "A", "M", "J", "J", "A", "S", "O", "N", "D"];
  const monthBedSum = Array(12).fill(0);
  const monthBedCnt = Array(12).fill(0);
  Object.entries(byDate).forEach(([iso, e]) => {
    if (!iso.startsWith(String(year))) return;
    if (!e?.bedTime) return;
    const mo = Number(iso.slice(5, 7)) - 1;
    monthBedSum[mo] += parseHM(e.bedTime);
    monthBedCnt[mo]++;
  });
  const monthVals = monthBedSum.map((s, i) => (monthBedCnt[i] ? Math.round(s / monthBedCnt[i]) : null));

  let lastMonthLabel = "—";
  let lastBed = "—";
  let lastPhone = "—";
  const sorted = Object.keys(byDate).sort().reverse();
  const lastIso = sorted[0];
  if (lastIso) {
    const [yStr, mo] = lastIso.split("-");
    lastMonthLabel = `${months[Number(mo) - 1]} ${yStr}`;
    const e = byDate[lastIso];
    if (e?.bedTime) lastBed = formatClock(e.bedTime);
    if (e?.phoneDown) lastPhone = formatClock(e.phoneDown);
  }

  function formatAvgBed(minutes: number): string {
    const h = Math.floor(minutes / 60) % 24;
    const m = Math.round(minutes % 60);
    const d = new Date();
    d.setHours(h, m, 0, 0);
    return d.toLocaleTimeString("zh-CN", { hour: "numeric", minute: "2-digit" });
  }

  return (
    <section className="space-y-4">
      <div>
        <h2 className="text-[22px] font-bold tracking-tight text-ios-label">年度节律</h2>
        <p className="mt-1 text-[14px] text-ios-label-secondary">{year} 年就寝与离屏概览</p>
      </div>

      <div className="grid grid-cols-2 gap-3">
        <div className="lt-card-surface rounded-[var(--radius-card)] p-4 dark:bg-[var(--lt-card)]">
          <p className="text-[12px] font-medium text-ios-label-secondary">当前连续记录</p>
          <p className="mt-2 text-[24px] font-semibold tabular-nums">{streak} 天</p>
        </div>
        <div className="lt-card-surface rounded-[var(--radius-card)] p-4 dark:bg-[var(--lt-card)]">
          <p className="text-[12px] font-medium text-ios-label-secondary">本年平均上床</p>
          <p className="mt-2 text-[24px] font-semibold tabular-nums">
            {avgBedYear != null ? formatAvgBed(avgBedYear) : "—"}
          </p>
        </div>
      </div>

      <div className="lt-card-surface rounded-[var(--radius-card)] p-5 dark:bg-[var(--lt-card)]">
        <div className="mb-3 flex items-center justify-between">
          <h3 className="text-[16px] font-semibold">记录完整度</h3>
          <span className="text-[12px] font-medium text-ios-label-secondary">年视图</span>
        </div>
        <div
          className="grid w-full gap-1"
          style={{ gridTemplateColumns: "repeat(14, minmax(0, 1fr))" }}
        >
          {heatCells.map((c) => (
            <div
              key={c.iso}
              title={c.iso}
              className="aspect-square rounded-sm"
              style={{
                background:
                  c.level === 0
                    ? "var(--lt-track)"
                    : c.level === 1
                      ? "rgba(34,197,94,0.28)"
                      : c.level === 2
                        ? "rgba(34,197,94,0.55)"
                        : "rgba(34,197,94,0.88)",
              }}
            />
          ))}
        </div>
        <div className="mt-3 flex items-center justify-end gap-2 text-[11px] text-ios-label-tertiary">
          <span>少</span>
          <span className="h-3 w-3 rounded-sm bg-[var(--lt-track)]" />
          <span className="h-3 w-3 rounded-sm bg-green-500/40" />
          <span className="h-3 w-3 rounded-sm bg-green-500/70" />
          <span className="h-3 w-3 rounded-sm bg-green-600" />
          <span>多</span>
        </div>
      </div>

      <MonthlyBedLineChart months={months} values={monthVals} />

      <div className="lt-card-surface rounded-[var(--radius-card)] p-5 dark:bg-[var(--lt-card)]">
        <h3 className="text-[16px] font-semibold">月度摘要</h3>
        <div className="mt-4 flex items-center justify-between border-t border-[var(--lt-border)] pt-4">
          <div>
            <p className="text-[15px] font-bold">{lastMonthLabel}</p>
            <p className="mt-1 text-[13px] text-ios-label-secondary">
              上床 {lastBed}
              <span className="mx-2">·</span>
              离屏 {lastPhone}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

function MonthlyBedLineChart({
  months,
  values,
}: {
  months: string[];
  values: (number | null)[];
}) {
  const w = 320;
  const h = 100;
  const pad = { top: 12, bottom: 22, left: 8, right: 8 };
  const innerW = w - pad.left - pad.right;
  const innerH = h - pad.top - pad.bottom;
  const validNums = values.filter((v): v is number => v != null);
  let min = validNums.length ? Math.min(...validNums) : 0;
  let max = validNums.length ? Math.max(...validNums) : 1;
  if (min === max) {
    min -= 30;
    max += 30;
  }

  const pts = values.map((v, i) => {
    if (v == null) return null;
    const x = pad.left + (i / 11) * innerW;
    const y = pad.top + innerH - ((v - min) / (max - min)) * innerH;
    return { x, y };
  });

  let d = "";
  for (let i = 0; i < 11; i++) {
    const a = pts[i];
    const b = pts[i + 1];
    if (!a || !b) continue;
    d += d ? ` M ${a.x} ${a.y} L ${b.x} ${b.y}` : `M ${a.x} ${a.y} L ${b.x} ${b.y}`;
  }

  return (
    <div className="lt-card-surface rounded-[var(--radius-card)] p-5 dark:bg-[var(--lt-card)]">
      <h3 className="text-[16px] font-semibold">上床时间（月均）</h3>
      <svg viewBox={`0 0 ${w} ${h}`} className="mt-4 w-full" role="img" aria-hidden>
        {d ? (
          <path d={d} fill="none" stroke="var(--lt-blue)" strokeWidth="2.5" strokeLinecap="round" />
        ) : null}
        {pts.map((p, i) =>
          p ? (
            <circle key={i} cx={p.x} cy={p.y} r="3" fill="var(--lt-blue)" />
          ) : null
        )}
        {months.map((m, i) => (
          <text
            key={m + i}
            x={pad.left + (i / 11) * innerW}
            y={h - 4}
            textAnchor="middle"
            className="fill-ios-label-tertiary"
            style={{ fontSize: "10px" }}
          >
            {m}
          </text>
        ))}
      </svg>
    </div>
  );
}
