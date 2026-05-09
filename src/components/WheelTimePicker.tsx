import { useCallback, useEffect, useRef } from "react";

const ITEM_H = 44;
const VISIBLE_H = 220;
const PAD = (VISIBLE_H - ITEM_H) / 2;

function parseTime(s: string): [number, number] {
  const m = String(s || "").match(/^(\d{1,2}):(\d{2})$/);
  if (!m) return [19, 0];
  let h = Number.parseInt(m[1], 10);
  let min = Number.parseInt(m[2], 10);
  if (!Number.isFinite(h) || h < 0 || h > 23) h = 19;
  if (!Number.isFinite(min) || min < 0 || min > 59) min = 0;
  return [h, min];
}

function formatTime(h: number, mi: number): string {
  return `${String(h).padStart(2, "0")}:${String(mi).padStart(2, "0")}`;
}

type Props = {
  /** 打开同一条记录时与 initial 一起变化，用于重置滚轮位置 */
  syncToken: string;
  initial: string;
  onChange: (value: string) => void;
};

export function WheelTimePicker({ syncToken, initial, onChange }: Props) {
  const hourRef = useRef<HTMLDivElement>(null);
  const minuteRef = useRef<HTMLDivElement>(null);
  const hourVal = useRef(0);
  const minuteVal = useRef(0);

  const scrollTo = useCallback((h: number, mi: number) => {
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        if (hourRef.current) hourRef.current.scrollTop = h * ITEM_H;
        if (minuteRef.current) minuteRef.current.scrollTop = mi * ITEM_H;
      });
    });
  }, []);

  useEffect(() => {
    const [h, mi] = parseTime(initial);
    hourVal.current = h;
    minuteVal.current = mi;
    scrollTo(h, mi);
  }, [syncToken, initial, scrollTo]);

  const emit = useCallback(
    (h: number, mi: number) => {
      hourVal.current = h;
      minuteVal.current = mi;
      onChange(formatTime(h, mi));
    },
    [onChange]
  );

  const onHourScroll = useCallback(() => {
    const el = hourRef.current;
    if (!el) return;
    const h = Math.max(0, Math.min(23, Math.round(el.scrollTop / ITEM_H)));
    emit(h, minuteVal.current);
  }, [emit]);

  const onMinuteScroll = useCallback(() => {
    const el = minuteRef.current;
    if (!el) return;
    const mi = Math.max(0, Math.min(59, Math.round(el.scrollTop / ITEM_H)));
    emit(hourVal.current, mi);
  }, [emit]);

  const hours = Array.from({ length: 24 }, (_, i) => i);
  const minutes = Array.from({ length: 60 }, (_, i) => i);

  return (
    <div
      className="relative mx-auto w-full max-w-[320px] select-none"
      style={{ height: VISIBLE_H }}
      aria-label="时间滚轮"
    >
      <div
        className="pointer-events-none absolute inset-x-4 top-1/2 z-0 -translate-y-1/2 rounded-xl border border-ios-separator/50 bg-ios-label/[0.06] dark:bg-white/[0.06]"
        style={{ height: ITEM_H }}
        aria-hidden
      />
      <div
        className="pointer-events-none absolute inset-x-0 top-0 z-10 bg-gradient-to-b from-[var(--ios-bg-elevated)] via-[var(--ios-bg-elevated)]/90 to-transparent"
        style={{ height: PAD }}
        aria-hidden
      />
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 z-10 bg-gradient-to-t from-[var(--ios-bg-elevated)] via-[var(--ios-bg-elevated)]/90 to-transparent"
        style={{ height: PAD }}
        aria-hidden
      />

      <div className="relative z-20 flex h-full items-stretch justify-center gap-1 pt-0">
        <div
          ref={hourRef}
          onScroll={onHourScroll}
          className="lt-wheel-scroll flex-1 snap-y snap-mandatory overflow-y-auto overscroll-contain"
          style={{
            paddingTop: PAD,
            paddingBottom: PAD,
            scrollSnapType: "y mandatory",
            WebkitOverflowScrolling: "touch",
          }}
        >
          {hours.map((h) => (
            <div
              key={h}
              style={{ height: ITEM_H }}
              className="flex shrink-0 snap-center items-center justify-center text-[22px] font-medium tabular-nums text-ios-label"
            >
              {String(h).padStart(2, "0")}
            </div>
          ))}
        </div>

        <div className="flex w-5 shrink-0 items-center justify-center text-[22px] font-semibold leading-none text-ios-label-tertiary">
          :
        </div>

        <div
          ref={minuteRef}
          onScroll={onMinuteScroll}
          className="lt-wheel-scroll flex-1 snap-y snap-mandatory overflow-y-auto overscroll-contain"
          style={{
            paddingTop: PAD,
            paddingBottom: PAD,
            scrollSnapType: "y mandatory",
            WebkitOverflowScrolling: "touch",
          }}
        >
          {minutes.map((m) => (
            <div
              key={m}
              style={{ height: ITEM_H }}
              className="flex shrink-0 snap-center items-center justify-center text-[22px] font-medium tabular-nums text-ios-label"
            >
              {String(m).padStart(2, "0")}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
