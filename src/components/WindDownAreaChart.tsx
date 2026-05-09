/** 近 7 日床上使用手机时长（上床→离屏）· 越短越好 */

type Props = {
  labels: string[];
  values: (number | null)[];
  /** 较短较好：curr 相对 prev 缩短的比例（正数表示改进） */
  pctBetterVsLastWeek: number | null;
};

export function WindDownAreaChart({ labels, values, pctBetterVsLastWeek }: Props) {
  const w = 340;
  const h = 140;
  const pad = { top: 16, right: 10, bottom: 32, left: 10 };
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

  let lineD = "";
  for (let i = 0; i < pts.length; i++) {
    const p = pts[i];
    if (!p) continue;
    const prev = i > 0 ? pts[i - 1] : null;
    if (!prev) lineD += (lineD ? " " : "") + `M ${p.x} ${p.y}`;
    else lineD += ` L ${p.x} ${p.y}`;
  }

  const first = pts.findIndex((p) => p != null);
  const last = pts.map(Boolean).lastIndexOf(true);
  let areaD = "";
  if (first >= 0 && last >= first && pts[first] && pts[last]) {
    const x0 = pts[first]!.x;
    const x1 = pts[last]!.x;
    const yb = pad.top + innerH;
    let seg = "";
    for (let i = 0; i < pts.length; i++) {
      const p = pts[i];
      if (!p) continue;
      const pr = i > 0 ? pts[i - 1] : null;
      if (!pr) seg += `M ${p.x} ${p.y}`;
      else seg += ` L ${p.x} ${p.y}`;
    }
    areaD = `${seg} L ${x1} ${yb} L ${x0} ${yb} Z`;
  }

  const pctLabel =
    pctBetterVsLastWeek != null
      ? `较上周 ${pctBetterVsLastWeek >= 0 ? "缩短" : "增加"} ${Math.abs(pctBetterVsLastWeek)}%`
      : "暂无环比";

  const goodTrend = pctBetterVsLastWeek != null && pctBetterVsLastWeek >= 0;

  return (
    <div className="lt-card-surface rounded-[var(--radius-card)] p-5 dark:bg-[var(--lt-card)]">
      <div className="flex items-start justify-between gap-2">
        <h3 className="text-[16px] font-semibold text-ios-label">床上使用手机（分钟）</h3>
        <span
          className={`text-[13px] font-semibold ${
            pctBetterVsLastWeek != null ? (goodTrend ? "text-[var(--lt-green)]" : "text-ios-red") : "text-ios-label-secondary"
          }`}
        >
          {pctLabel}
        </span>
      </div>
      <p className="mt-1 text-[12px] text-ios-label-tertiary">上床 → 放下手机 · 越短越好</p>
      <div className="mt-4 overflow-x-auto">
        <svg
          width="100%"
          viewBox={`0 0 ${w} ${h}`}
          className="min-h-[140px]"
          preserveAspectRatio="xMidYMid meet"
          role="img"
          aria-label="床上使用手机趋势"
        >
          <defs>
            <linearGradient id="lt-wind-area" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="var(--lt-green)" stopOpacity="0.35" />
              <stop offset="100%" stopColor="var(--lt-green)" stopOpacity="0" />
            </linearGradient>
          </defs>
          {areaD ? <path d={areaD} fill="url(#lt-wind-area)" /> : null}
          {lineD ? (
            <path
              d={lineD}
              fill="none"
              stroke="var(--lt-green)"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          ) : null}
          {pts.map((p, i) =>
            p ? (
              <circle
                key={i}
                cx={p.x}
                cy={p.y}
                r="4"
                fill="var(--lt-card)"
                stroke="var(--lt-green)"
                strokeWidth="2"
              />
            ) : null
          )}
          {labels.map((lb, i) => {
            const x = pad.left + (i / Math.max(labels.length - 1, 1)) * innerW;
            return (
              <text
                key={lb + String(i)}
                x={x}
                y={h - 8}
                textAnchor="middle"
                className="fill-ios-label-tertiary"
                style={{ fontSize: "11px" }}
              >
                {lb}
              </text>
            );
          })}
        </svg>
      </div>
    </div>
  );
}
