import type { ReactNode } from "react";

export function PixelTip({
  title = "Nice to know",
  children,
}: {
  title?: string;
  children: ReactNode;
}) {
  return (
    <aside className="pixel-tip">
      <img src="/images/art/buddy-idea.svg" alt="" width={58} height={54} />
      <div className="pixel-tip__bubble">
        <span className="pixel-tip__title">{title}</span>
        {children}
      </div>
    </aside>
  );
}
