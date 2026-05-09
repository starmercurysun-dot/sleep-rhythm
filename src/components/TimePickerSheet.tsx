import { useEffect, useState } from "react";
import type { TimeField } from "../types";
import { TIME_LABELS } from "../types";
import { WheelTimePicker } from "./WheelTimePicker";

type Props = {
  open: boolean;
  field: TimeField | null;
  initial: string;
  /** 顶部灰字，默认「记录时间」；长期目标时可传入说明文案 */
  sheetSubtitle?: string;
  onClose: () => void;
  onConfirm: (field: TimeField, value: string) => void;
  onClear: (field: TimeField) => void;
};

export function TimePickerSheet({
  open,
  field,
  initial,
  sheetSubtitle = "记录时间",
  onClose,
  onConfirm,
  onClear,
}: Props) {
  const [picked, setPicked] = useState(() => initial || "19:00");

  useEffect(() => {
    if (open && field) {
      setPicked(initial || "19:00");
    }
  }, [open, field, initial]);

  if (!open || !field) return null;

  const title = TIME_LABELS[field];
  const syncToken = `${field}-${open}-${initial || ""}`;

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center">
      <button
        type="button"
        className="absolute inset-0 bg-black/35 backdrop-blur-[2px]"
        aria-label="关闭"
        onClick={onClose}
      />
      <div
        className="glass-panel relative z-10 w-full max-w-[430px] rounded-t-[20px] border border-ios-separator/60 p-4 shadow-2xl safe-pb"
        style={{ background: "var(--ios-bg-elevated)" }}
      >
        <div className="mx-auto mb-3 h-1 w-10 rounded-full bg-ios-label-tertiary/40" />
        <p className="text-center text-[13px] font-semibold uppercase tracking-wider text-ios-label-secondary">
          {sheetSubtitle}
        </p>
        <h2 className="mt-1 text-center text-xl font-semibold tracking-tight">{title}</h2>

        <div className="mt-4 flex flex-col items-center gap-4">
          <WheelTimePicker syncToken={syncToken} initial={initial || "19:00"} onChange={setPicked} />

          <div className="flex w-full max-w-[340px] gap-3 pt-2">
            <button
              type="button"
              className="flex-1 rounded-2xl border border-ios-separator bg-transparent py-3.5 text-[17px] font-medium text-ios-red transition-colors hover:bg-ios-red/10 active:bg-ios-red/15"
              onClick={() => {
                onClear(field);
                onClose();
              }}
            >
              清除
            </button>
            <button
              type="button"
              className="flex-[1.4] rounded-2xl py-3.5 text-[17px] font-semibold shadow-lg transition-opacity focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ios-cta-fill)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--ios-bg-elevated)] active:opacity-90"
              style={{
                background: "var(--ios-cta-fill)",
                color: "var(--ios-cta-label)",
              }}
              onClick={() => {
                if (picked) {
                  try {
                    navigator.vibrate?.(12);
                  } catch {
                    /* ignore */
                  }
                  onConfirm(field, picked);
                }
                onClose();
              }}
            >
              完成
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
