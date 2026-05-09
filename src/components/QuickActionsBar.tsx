import type { TimeField } from "../types";

const ACTIONS: { field: TimeField; label: string }[] = [
  { field: "workEnd", label: "下班" },
  { field: "homeArrival", label: "到家" },
  { field: "bedTime", label: "上床" },
  { field: "phoneDown", label: "离屏" },
];

type Props = {
  onPick: (field: TimeField) => void;
};

/** 晚间节律快捷打点：鼓励尽早记录上床与离屏 */
export function QuickActionsBar({ onPick }: Props) {
  return (
    <section>
      <h2 className="mb-2 text-[15px] font-semibold text-ios-label">快速操作</h2>
      <div className="flex flex-wrap gap-2">
        {ACTIONS.map(({ field, label }) => (
          <button
            key={field}
            type="button"
            onClick={() => onPick(field)}
            className="rounded-full border border-[var(--lt-border)] bg-[var(--lt-card)] px-4 py-2.5 text-[14px] font-semibold text-ios-label shadow-sm transition active:scale-[0.98] dark:bg-[var(--lt-card)]"
          >
            {label}
          </button>
        ))}
      </div>
    </section>
  );
}
