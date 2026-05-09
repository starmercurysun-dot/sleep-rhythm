import { useRef } from "react";
import { GlassCard } from "../components/GlassCard";
import type { Profile } from "../hooks/useProfile";

type Props = {
  dark: boolean;
  notifyOn: boolean;
  onToggleNotify: () => void;
  onToggleDark: () => void;
  onClearAll: () => void;
  onExportData: () => void;
  onImportBackup: (file: File) => void;
  profile: Profile;
  onEditProfile: () => void;
  onClose: () => void;
};

function initials(name: string): string {
  const p = name.trim().split(/\s+/);
  if (p.length >= 2) return (p[0][0] + p[1][0]).toUpperCase();
  return name.slice(0, 2).toUpperCase() || "LT";
}

/** PRD §6「我的」：用户信息、深色模式、通知设置、数据同步 */
export function ProfileView({
  dark,
  notifyOn,
  onToggleNotify,
  onToggleDark,
  onClearAll,
  onExportData,
  onImportBackup,
  profile,
  onEditProfile,
  onClose,
}: Props) {
  const importInputRef = useRef<HTMLInputElement>(null);

  return (
    <div className="space-y-6 pb-28 pt-2">
      <header className="flex items-center justify-between">
        <h1 className="text-[22px] font-bold text-ios-label">设置</h1>
        <button
          type="button"
          onClick={onClose}
          className="text-[22px] font-light leading-none text-ios-label-secondary"
          aria-label="关闭"
        >
          ×
        </button>
      </header>

      <GlassCard padding="p-4">
        <div className="flex items-center gap-4">
          <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-ios-label text-[18px] font-semibold text-white">
            {initials(profile.displayName)}
          </div>
          <div className="min-w-0 flex-1">
            <p className="text-[17px] font-semibold text-ios-label">{profile.displayName}</p>
            <p className="mt-0.5 truncate text-[14px] text-ios-label-secondary">{profile.email}</p>
          </div>
          <button
            type="button"
            onClick={onEditProfile}
            className="shrink-0 rounded-[var(--radius-input)] p-2 text-ios-label-secondary"
            aria-label="编辑资料"
          >
            <PencilIcon />
          </button>
        </div>
      </GlassCard>

      <section>
        <h2 className="mb-2 px-1 text-[12px] font-bold uppercase tracking-[0.12em] text-ios-label-secondary">
          通知设置
        </h2>
        <GlassCard padding="p-0 overflow-hidden">
          <button
            type="button"
            onClick={onToggleNotify}
            className="flex w-full items-center justify-between px-4 py-4 text-left active:bg-black/[0.03] dark:active:bg-white/[0.04]"
          >
            <span className="text-[16px] text-ios-label">晚间提醒（预留）</span>
            <span
              className={`rounded-full px-3 py-1 text-[12px] font-semibold ${
                notifyOn
                  ? "bg-[var(--lt-green-soft)] text-[var(--lt-green)]"
                  : "bg-[var(--lt-track)] text-ios-label-secondary"
              }`}
            >
              {notifyOn ? "开" : "关"}
            </span>
          </button>
          <p className="border-t border-[var(--lt-border)] px-4 py-3 text-[12px] leading-relaxed text-ios-label-tertiary">
            MVP 仅保存偏好；实际推送将在后续版本接入。
          </p>
        </GlassCard>
      </section>

      <section>
        <h2 className="mb-2 px-1 text-[12px] font-bold uppercase tracking-[0.12em] text-ios-label-secondary">
          偏好
        </h2>
        <GlassCard padding="p-0 overflow-hidden">
          <button
            type="button"
            onClick={onToggleDark}
            className="flex w-full items-center justify-between px-4 py-4 text-left active:bg-black/[0.03] dark:active:bg-white/[0.04]"
          >
            <span className="text-[16px] text-ios-label">深色模式</span>
            <span
              className={`rounded-full px-3 py-1 text-[12px] font-semibold ${
                dark
                  ? "bg-[var(--lt-green-soft)] text-[var(--lt-green)]"
                  : "bg-[var(--lt-track)] text-ios-label-secondary"
              }`}
            >
              {dark ? "开" : "关"}
            </span>
          </button>
        </GlassCard>
      </section>

      <section>
        <h2 className="mb-2 px-1 text-[12px] font-bold uppercase tracking-[0.12em] text-ios-label-secondary">
          数据同步
        </h2>
        <GlassCard padding="p-0 overflow-hidden">
          <div className="px-4 py-3 text-[13px] leading-relaxed text-ios-label-secondary">
            当前为<strong className="font-semibold text-ios-label"> 本地存储 </strong>
            。可导出或导入 JSON；导入会恢复<strong className="font-semibold text-ios-label"> 记录与睡眠目标 </strong>
            （备份中含 sleepGoals 时）。
          </div>
          <input
            ref={importInputRef}
            type="file"
            accept="application/json,.json"
            className="hidden"
            onChange={(ev) => {
              const f = ev.target.files?.[0];
              if (f) onImportBackup(f);
              ev.target.value = "";
            }}
          />
          <button
            type="button"
            onClick={onExportData}
            className="w-full border-t border-[var(--lt-border)] px-4 py-4 text-left text-[16px] font-semibold text-[var(--lt-blue)] active:bg-black/[0.03]"
          >
            导出备份 JSON
          </button>
          <button
            type="button"
            onClick={() => importInputRef.current?.click()}
            className="w-full border-t border-[var(--lt-border)] px-4 py-4 text-left text-[16px] font-semibold text-ios-label active:bg-black/[0.03]"
          >
            导入备份 JSON
          </button>
        </GlassCard>
      </section>

      <section>
        <h2 className="mb-2 px-1 text-[12px] font-bold uppercase tracking-[0.12em] text-ios-label-secondary">
          账户
        </h2>
        <GlassCard padding="p-0 overflow-hidden">
          <button
            type="button"
            onClick={() => {
              if (confirm("确定清除本设备上的全部记录？")) onClearAll();
            }}
            className="w-full px-4 py-4 text-left text-[16px] font-medium text-ios-red active:bg-black/[0.03]"
          >
            清除全部数据
          </button>
        </GlassCard>
      </section>

      <div className="px-2 pt-4 text-center">
        <p className="text-[12px] font-medium text-ios-label-secondary">早睡节律 v1.0.0</p>
        <p className="mt-1 text-[11px] text-ios-label-tertiary">下班到家 · 上床离屏 · 本地优先</p>
      </div>
    </div>
  );
}

function PencilIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden>
      <path
        d="M12 20h9M16.5 3.5a2.12 2.12 0 013 3L7 19l-4 1 1-4L16.5 3.5z"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
