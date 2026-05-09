import type { ReactElement } from "react";

type TabId = "home" | "stats" | "me";

type Props = {
  active: TabId;
  onChange: (id: TabId) => void;
};

const tabs: { id: TabId; label: string; icon: (active: boolean) => ReactElement }[] = [
  {
    id: "home",
    label: "首页",
    icon: (a) => (
      <svg width="26" height="26" viewBox="0 0 24 24" fill="none" aria-hidden>
        <path
          d="M4 10.5L12 4l8 6.5V20a1 1 0 01-1 1h-5v-6H10v6H5a1 1 0 01-1-1v-9.5z"
          stroke="currentColor"
          strokeWidth={a ? 2.2 : 1.6}
          strokeLinejoin="round"
          fill={a ? "currentColor" : "none"}
          fillOpacity={a ? 0.12 : 0}
        />
      </svg>
    ),
  },
  {
    id: "stats",
    label: "统计",
    icon: (a) => (
      <svg width="26" height="26" viewBox="0 0 24 24" fill="none" aria-hidden>
        <path
          d="M5 19h14M7 16V10M12 16V5M17 16v-6"
          stroke="currentColor"
          strokeWidth={a ? 2.4 : 2}
          strokeLinecap="round"
        />
      </svg>
    ),
  },
  {
    id: "me",
    label: "我的",
    icon: (a) => (
      <svg width="26" height="26" viewBox="0 0 24 24" fill="none" aria-hidden>
        <circle
          cx="12"
          cy="9"
          r="3.5"
          stroke="currentColor"
          strokeWidth={a ? 2.4 : 2}
        />
        <path
          d="M6 19c0-3.5 3-5 6-5s6 1.5 6 5"
          stroke="currentColor"
          strokeWidth={a ? 2.4 : 2}
          strokeLinecap="round"
        />
      </svg>
    ),
  },
];

export function TabBar({ active, onChange }: Props) {
  return (
    <nav
      className="glass-panel fixed bottom-0 left-0 right-0 z-40 border-t border-ios-separator/50 safe-pb"
      style={{ background: "var(--ios-tab-bg)" }}
    >
      <div className="mx-auto flex max-w-[430px] items-stretch justify-around px-2 pt-1">
        {tabs.map((t) => {
          const is = active === t.id;
          return (
            <button
              key={t.id}
              type="button"
              onClick={() => onChange(t.id)}
              className={`flex min-h-[49px] flex-1 flex-col items-center justify-center gap-0.5 rounded-xl py-1 transition-colors ${
                is ? "text-ios-tint" : "text-ios-label-secondary"
              }`}
            >
              <span className={is ? "opacity-100" : "opacity-85"}>{t.icon(is)}</span>
              <span className={`text-[10px] font-medium tracking-wide ${is ? "" : "opacity-90"}`}>
                {t.label}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}

export type { TabId };
