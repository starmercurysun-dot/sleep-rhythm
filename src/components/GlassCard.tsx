import type { ReactNode } from "react";

type Props = {
  children: ReactNode;
  className?: string;
  padding?: string;
  flat?: boolean;
};

/** PRD：卡片圆角 24px；原型为白底浅阴影卡片 */
export function GlassCard({ children, className = "", padding = "p-5", flat }: Props) {
  const surface = flat
    ? "bg-transparent"
    : "lt-card-surface dark:bg-[var(--lt-card)]";
  return (
    <div className={`${surface} ${padding} ${className}`}>{children}</div>
  );
}
