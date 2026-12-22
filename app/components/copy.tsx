import type { ReactNode } from "react";

// The body-copy primitives, shared by every site under this app so the
// paragraph type scale and the draft-note convention stay in one place.

/**
 * Draft notes wrapped in [brackets] render muted and italic so they can't be
 * mistaken for finished copy.
 */
export function isDraftNote(text: ReactNode) {
  return (
    typeof text === "string" && text.startsWith("[") && text.endsWith("]")
  );
}

export function Copy({ text }: { text: string }) {
  return (
    <p
      className={`text-[19px] leading-8 ${
        isDraftNote(text) ? "text-ink/35 italic" : "text-ink/80"
      }`}
    >
      {text}
    </p>
  );
}
