import type { DayEntry } from "../types";
import { formatClock } from "../utils/formatDisplay";
import { diffMinutesHHMM, formatMinutes } from "../utils/time";

/** 今日概览：下班 → 归家至就寝准备 → 床上使用手机（上床→离屏） */
export function TodayStatusCard({ entry }: { entry: DayEntry }) {
  const work = entry.workEnd ? formatClock(entry.workEnd) : "—";

  let homeToBed = "—";
  let homeToBedSub = "记录到家与上床时间";
  if (entry.homeArrival && entry.bedTime) {
    const m = diffMinutesHHMM(entry.homeArrival, entry.bedTime);
    homeToBed = formatMinutes(m);
    homeToBedSub = "到家 → 上床";
  } else if (entry.homeArrival && !entry.bedTime) {
    homeToBedSub = "还未记录上床";
  } else if (!entry.homeArrival && entry.bedTime) {
    homeToBedSub = "还可补充到家时间";
  }

  let screenBed = "—";
  let screenSub = "记录上床与放下手机";
  if (entry.bedTime && entry.phoneDown) {
    const m = diffMinutesHHMM(entry.bedTime, entry.phoneDown);
    screenBed = formatMinutes(m);
    screenSub = "上床 → 离屏·越短越好";
  } else if (entry.bedTime && !entry.phoneDown) {
    screenSub = "记得记录放下手机";
  } else if (!entry.bedTime && entry.phoneDown) {
    screenSub = "建议先记上床再记离屏";
  }

  const rows = [
    {
      k: "下班时间",
      v: work,
      sub: entry.workEnd ? "今日打卡" : "未记录",
      ac: "text-[var(--lt-blue)]",
    },
    {
      k: "睡前准备",
      v: homeToBed,
      sub: homeToBedSub,
      ac: "text-[var(--lt-green)]",
    },
    {
      k: "床上使用手机",
      v: screenBed,
      sub: screenSub,
      ac: "text-[var(--lt-blue)]",
    },
  ];

  return (
    <section className="lt-card-surface overflow-hidden rounded-[var(--radius-card)] dark:bg-[var(--lt-card)]">
      <div className="border-b border-[var(--lt-border)] px-5 py-3.5">
        <h2 className="text-[13px] font-semibold uppercase tracking-wider text-ios-label-secondary">
          今日状态
        </h2>
        <p className="mt-0.5 text-[16px] font-semibold text-ios-label">今日概览</p>
      </div>
      <ul className="divide-y divide-[var(--lt-border)]">
        {rows.map((r) => (
          <li key={r.k} className="flex items-center justify-between gap-3 px-5 py-3.5">
            <div>
              <p className="text-[13px] text-ios-label-secondary">{r.k}</p>
              <p className={`mt-0.5 text-[17px] font-semibold tabular-nums ${r.ac}`}>{r.v}</p>
            </div>
            <p className="max-w-[48%] text-right text-[12px] leading-snug text-ios-label-tertiary">{r.sub}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
