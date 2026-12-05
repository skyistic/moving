"use client";

import { useState } from "react";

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
// match. Semantically a vertical tab set: the list is the tablist, the frame
// is the panel.
export default function FeatureShowcase({ items }: { items: Feature[] }) {
  const [active, setActive] = useState(0);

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
            </li>
          );
        })}
      </ul>
    </div>
  );
}
