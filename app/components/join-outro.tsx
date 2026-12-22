"use client";

import { useEffect, useRef, useState } from "react";

// The sign-off panel at the foot of the page, and what it does when you reach
// the end: the screenshot grows out of its inset frame to fill the viewport,
// then "Join Artiss today" rises over it.
//
// The section is a scroll runway (RUNWAY tall) with the panel stuck to the top
// of it, so the panel is already pinned and centered by the time it expands —
// nothing moves under the user while the growth is playing. A sentinel pinned
// near the foot of the runway is what flips the switch: once it crosses into
// view the panel opens, and scrolling back up closes it again, so the end of
// the page isn't a one-way door.
//
// Everything is driven off the single `open` boolean with CSS transitions and
// staggered delays rather than a timeline, which keeps the reverse for free:
// closing just runs the same transitions back with no delay.
const RUNWAY = "h-[170vh]";

/** Matches the expand; the overlay waits it out before starting. */
const EXPAND = "duration-[1100ms] ease-[cubic-bezier(0.16,1,0.3,1)]";

export default function JoinOutro({
  image,
  alt,
  headline = "Join Artiss today",
  ctaLabel = "Get started",
  ctaHref = "https://artiss.com",
}: {
  image: string;
  alt: string;
  /** Overridable so sites on other subdomains can close on their own words. */
  headline?: string;
  ctaLabel?: string;
  ctaHref?: string;
}) {
  const sentinel = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const el = sentinel.current;
    if (!el) return;

    const observer = new IntersectionObserver(([entry]) =>
      setOpen(entry.isIntersecting),
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    // The id is what TopBar watches to know when to get out of the way.
    <section id="preview" className={`relative ${RUNWAY}`}>
      <div
        ref={sentinel}
        aria-hidden="true"
        className="pointer-events-none absolute bottom-[55vh] h-px w-full"
      />

      <div className="sticky top-0 flex h-screen items-center justify-center overflow-hidden">
        {/* Closed height is the shot's own ratio (985/1920) against the inset
            width, so the panel sits at its natural size until it's told to
            grow. It has to be an explicit length rather than an aspect-ratio:
            a height the browser derives can't be transitioned. */}
        <div
          className={`relative overflow-hidden shadow-2xl shadow-ink/10 transition-[width,height,border-radius] motion-reduce:transition-none ${EXPAND} ${
            open
              ? "h-screen w-full rounded-none"
              : "h-[51vw] w-[calc(100%-1.5rem)] rounded-3xl sm:w-[calc(100%-3rem)] sm:rounded-4xl"
          }`}
        >
          {/* object-left keeps the artwork in frame when the viewport is
              taller than the shot and the crop bites. */}
          <img
            src={image}
            alt={alt}
            className="h-full w-full object-cover object-left"
            loading="lazy"
          />

          {/* The scrim is what makes the type readable over the screenshot,
              so it leads the reveal and the words follow it in. */}
          <div
            inert={!open}
            className={`absolute inset-0 flex flex-col items-center justify-center gap-7 bg-ink/55 px-6 text-center backdrop-blur-[2px] transition-opacity duration-700 ease-out motion-reduce:transition-none ${
              open ? "opacity-100 delay-[900ms]" : "opacity-0"
            }`}
          >
            {/* Lifting out of a blur rather than just fading: it reads as the
                words coming into focus on top of the panel instead of a
                caption switching on. */}
            <h2
              className={`font-display text-4xl tracking-tight text-paper transition duration-[900ms] ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:transition-none sm:text-6xl ${
                open
                  ? "translate-y-0 opacity-100 blur-0 delay-[1050ms]"
                  : "translate-y-5 opacity-0 blur-[6px]"
              }`}
            >
              {headline}
            </h2>

            {/* The entrance lives on the wrapper so the button keeps its own
                short transition: on the link itself, the 1250ms delay that
                holds it back during the reveal would also stall the hover. */}
            <div
              className={`transition duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:transition-none ${
                open
                  ? "translate-y-0 opacity-100 delay-[1250ms]"
                  : "translate-y-4 opacity-0"
              }`}
            >
              {/* The fill is a layer of its own scaled up from the bottom
                  edge, rather than a background colour swap: a transition on
                  `background` can only cross-fade, it can't sweep. The label
                  rides above it and flips to white as it passes. */}
              <a
                href={ctaHref}
                className="group relative inline-flex items-center justify-center overflow-hidden rounded-full bg-white px-8 py-3.5 text-[15px] font-semibold text-ink shadow-lg shadow-ink/20 transition-colors duration-300 ease-out hover:text-white focus-visible:text-white motion-reduce:transition-none"
              >
                <span
                  aria-hidden="true"
                  // Overshoots the button on every side: a pixel of bleed at
                  // the edges and 3% past the top, so the rounded clip and the
                  // rounding of the scaled height can't leave a white hairline
                  // behind. The overshoot is invisible — overflow-hidden eats
                  // it — and the bottom stays pinned by the origin.
                  className="absolute -inset-px origin-bottom scale-y-0 bg-ink transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-y-[1.03] group-focus-visible:scale-y-[1.03] motion-reduce:transition-none"
                />
                <span className="relative">{ctaLabel}</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
