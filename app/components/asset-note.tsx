import type { ReactNode } from "react";

// Explicit design-review content. Remove resolved notes before publishing.
export function AssetNote({ id, label, children }: { id: string; label: string; children: ReactNode }) {
  return (
    <details className="asset-note">
      <summary><span className="asset-note-dot" aria-hidden="true" />Design note {id}<span className="asset-note-label"> / {label}</span><span aria-hidden="true">+</span></summary>
      <div className="asset-note-content">{children}</div>
    </details>
  );
}
