import type { ReactNode } from "react";

export function DocNote({
  title,
  children,
}: {
  title?: string;
  children: ReactNode;
}) {
  return (
    <aside className="doc-note">
      {title && <strong className="doc-note__title">{title}</strong>}
      <div className="doc-note__body">{children}</div>
    </aside>
  );
}
