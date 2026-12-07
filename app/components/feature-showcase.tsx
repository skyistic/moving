"use client";

import { useEffect, useRef, useState } from "react";

/** How long a feature holds before the showcase moves to the next one. */
const CYCLE_MS = 4000;

export type Feature = {
  title: string;
  text: string;
  image?: string;
  /**
   * Which edge of the shot to hold onto when the 4:3 frame crops it.
   * Tailwind object-position class; defaults to the top left corner.
   */
  align?: string;
  /** Tone block shown in place of a screenshot that doesn't exist yet. */
  tone?: string;
};

// Picture on the left, the features listed down the right. Picking one lights
// it up and drops the rest back to a muted grey, and the picture changes to
// match. Left alone it advances on its own, the rule under the active feature
// filling left to right as its turn runs out. Semantically a vertical tab set:
// the list is the tablist, the frame is the panel.
export default function FeatureShowcase({ items }: { items: Feature[] }) {
  const [active, setActive] = useState(0);
  const bars = useRef<(HTMLDivElement | null)[]>([]);

  // One rAF loop drives the active bar and hands over when it tops out.
  // Writing scaleX straight onto the node keeps the fill off React's render
  // path, so only the handover costs a render. Re-running on `active` means a
  // click restarts the countdown for free: the cleanup empties the bar the
  // click moved away from.
  useEffect(() => {
    const bar = bars.current[active];

    // Nothing to count down when the cycling is switched off; the active bar
    // sits full so the rule still marks where you are.
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      if (bar) bar.style.transform = "scaleX(1)";
      return () => {
        if (bar) bar.style.transform = "scaleX(0)";
      };
    }

    let frame = 0;
    let start = 0;

    const tick = (now: number) => {
      if (!start) start = now;
      const progress = Math.min(1, (now - start) / CYCLE_MS);
      if (bar) bar.style.transform = `scaleX(${progress})`;
      if (progress === 1) {
        setActive((i) => (i + 1) % items.length);
        return;
      }
      frame = requestAnimationFrame(tick);
    };

    frame = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(frame);
      if (bar) bar.style.transform = "scaleX(0)";
    };
  }, [active, items.length]);

  return (
    <div className="grid items-center gap-10 sm:grid-cols-2 sm:gap-14">
      {/* The frames are stacked and cross-faded rather than swapped out, so
          the column can't jump height between features and each shot is
          already decoded by the time it's picked. The fixed aspect does the
          same job for pictures of differing proportions. */}
      <div
        role="tabpanel"
        aria-labelledby={`feature-${active}`}
        className="relative aspect-[4/3] overflow-hidden rounded-3xl"
      >
        {items.map((item, i) => (
          <div
            key={item.title}
            aria-hidden={i !== active}
            className={`absolute inset-0 transition-opacity duration-300 ease-out ${
              i === active ? "opacity-100" : "opacity-0"
            }`}
          >
            {item.image ? (
              <img
                src={item.image}
                alt={item.title}
                className={`size-full object-cover ${item.align ?? "object-left-top"}`}
              />
            ) : (
              <div
                className={`flex size-full items-center justify-center ${item.tone}`}
              >
                <span className="text-sm tracking-wide text-ink/50 italic">
                  image
                </span>
              </div>
            )}
          </div>
        ))}
      </div>

      <ul
        role="tablist"
        aria-orientation="vertical"
        className="divide-y divide-ink/10"
      >
        {items.map((item, i) => {
          const isActive = i === active;
          return (
            <li key={item.title} role="presentation">
              <button
                type="button"
                role="tab"
                id={`feature-${i}`}
                aria-selected={isActive}
                onClick={() => setActive(i)}
                className={`w-full cursor-pointer py-5 text-left transition-colors duration-200 ${
                  isActive ? "text-ink" : "text-ink/35 hover:text-ink/60"
                }`}
              >
                <h3 className="font-display text-xl tracking-tight sm:text-2xl">
                  {item.title}
                </h3>
                <p className="mt-1 text-[17px] leading-7">{item.text}</p>
              </button>

              {/* The countdown, sitting on the rule below the feature. The
                  track is left empty rather than tinted: a faint line here
                  would double up with the divider underneath it on every
                  feature that isn't currently running. */}
              <div aria-hidden="true" className="h-px">
                <div
                  ref={(el) => {
                    bars.current[i] = el;
                  }}
                  className="h-px origin-left bg-ink"
                  style={{ transform: "scaleX(0)" }}
                />
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
