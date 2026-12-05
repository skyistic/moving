"use client";

import { useEffect, useRef, useState } from "react";

// Fixed bar holding the page's four landmarks, with a scroll progress rule
// along its bottom edge. The rule is a black hairline scaled on the x axis
// from 0 at the top of the page to 1 at the bottom; scaling a transform keeps
// the work off the layout path, so it's cheap to touch every scroll frame.
// `animation-timeline: scroll()` would do this in pure CSS but isn't in Safari
// or Firefox yet, so the position is read in a rAF-throttled scroll handler.
// Lenis moves the real window scroll, so the native `scroll` event is enough.
const links = [
  { label: "What?", href: "#whats-happening" },
  { label: "FAQ", href: "#faq" },
  { label: "Roadmap", href: "#roadmap" },
  { label: "Retrospective", href: "#timeline" },
];

export default function TopBar() {
  const rule = useRef<HTMLDivElement>(null);
  const [atPreview, setAtPreview] = useState(false);

  // Clear out once the preview panel at the foot of the page comes up, so
  // nothing floats over it. The bottom inset means it waits until the panel
  // has risen into the lower fifth of the screen rather than firing the
  // instant its first pixel appears.
  useEffect(() => {
    const preview = document.getElementById("preview");
    if (!preview) return;

    const observer = new IntersectionObserver(
      ([entry]) => setAtPreview(entry.isIntersecting),
      { rootMargin: "0px 0px -20% 0px" },
    );
    observer.observe(preview);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    let frame = 0;

    const update = () => {
      frame = 0;
      const scrollable =
        document.documentElement.scrollHeight - window.innerHeight;
      const progress = scrollable > 0 ? window.scrollY / scrollable : 0;
      const clamped = Math.min(1, Math.max(0, progress));
      if (rule.current) {
        rule.current.style.transform = `scaleX(${clamped})`;
      }
    };

    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      if (frame) cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 bg-background transition duration-300 ease-out ${
        atPreview
          ? "pointer-events-none -translate-y-full opacity-0"
          : "translate-y-0 opacity-100"
      }`}
    >
      <nav className="flex h-14 items-center justify-center gap-6 px-5 sm:gap-10">
        {links.map(({ label, href }) => (
          <a
            key={href}
            href={href}
            className="text-[15px] whitespace-nowrap text-ink/60 transition-colors hover:text-ink sm:text-base"
          >
            {label}
          </a>
        ))}
      </nav>
      {/* The faint track doubles as the hairline between bar and page. */}
      <div aria-hidden="true" className="h-px bg-ink/10">
        <div
          ref={rule}
          className="h-px origin-left bg-ink"
          style={{ transform: "scaleX(0)" }}
        />
      </div>
    </header>
  );
}
