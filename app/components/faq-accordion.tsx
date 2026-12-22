"use client";

import { useState } from "react";

// Editorial accordion for the v2 FAQ: hairline rules instead of the glass card
// used on the root page, and one answer open at a time. The plus icon rotates
// 45° into an X; the answer expands via a 0fr→1fr grid row so it animates to
// its natural height without measuring it.
// An answer may be a single paragraph or several; an array renders one <p> per
// entry, and a trailing `link` hangs off the last of them.
type FaqItem = {
  question: string;
  answer: string | string[];
  link?: { label: string; href: string };
};

// Two skins over identical behaviour. "editorial" is the Artfol letter's
// hairline look; "artiss" is the product's, for the devnote site — Outfit
// headings, lilac rules and the blush accent on the open row.
type Variant = "editorial" | "artiss";

export default function FaqAccordion({
  items,
  variant = "editorial",
}: {
  items: FaqItem[];
  variant?: Variant;
}) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const artiss = variant === "artiss";

  return (
    // The negative top margin cancels the first row's py-5 so the first
    // question lines up with the "FAQ" heading in the left column. The artiss
    // skin sits inside a card that already provides that padding, so it keeps
    // its own rhythm instead.
    <dl
      className={
        artiss ? "divide-y divide-line" : "-mt-5 divide-y divide-ink/10"
      }
    >
      {items.map((item, index) => {
        const isOpen = openIndex === index;
        const panelId = `faq-panel-${index}`;
        const paragraphs = Array.isArray(item.answer)
          ? item.answer
          : [item.answer];
        return (
          <div key={item.question}>
            <dt>
              <button
                type="button"
                onClick={() => setOpenIndex(isOpen ? null : index)}
                aria-expanded={isOpen}
                aria-controls={panelId}
                className={`group flex w-full items-center justify-between gap-6 text-left ${
                  artiss ? "py-5 sm:py-6" : "py-5"
                }`}
              >
                <span
                  className={
                    artiss
                      ? `font-heading text-[17px] leading-7 font-bold transition-colors sm:text-[19px] ${
                          isOpen ? "text-blush-deep" : "text-ink-deep"
                        }`
                      : "text-[19px] leading-8 font-semibold"
                  }
                >
                  {item.question}
                </span>
                {/* The artiss skin gives the toggle a filled pill of its own —
                    the product leans on round chips for every control. */}
                <span
                  aria-hidden="true"
                  className={`shrink-0 transition-all duration-300 ease-out ${
                    artiss
                      ? `flex size-8 items-center justify-center rounded-full ${
                          isOpen
                            ? "bg-blush-deep text-white"
                            : "bg-sunken text-muted group-hover:bg-blush/40 group-hover:text-blush-deep"
                        }`
                      : "text-ink/40 group-hover:text-ink"
                  } ${isOpen ? "rotate-45" : ""}`}
                >
                  <svg viewBox="0 0 14 14" fill="none" className="size-4">
                    <path
                      d="M7 1v12M1 7h12"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                    />
                  </svg>
                </span>
              </button>
            </dt>
            <dd
              id={panelId}
              className={`grid transition-[grid-template-rows] duration-300 ease-out ${
                isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
              }`}
            >
              <div
                className={`overflow-hidden transition-opacity duration-300 ${
                  isOpen ? "opacity-100" : "opacity-0"
                }`}
              >
                <div
                  className={
                    artiss ? "space-y-4 pr-2 pb-6 sm:pr-10" : "space-y-4 pr-10 pb-6"
                  }
                >
                  {paragraphs.map((text, i) => (
                    <p
                      key={text}
                      className={
                        artiss
                          ? "text-[16px] leading-7 text-muted sm:text-[17px]"
                          : "text-[19px] leading-8 text-ink/70"
                      }
                    >
                      {text}{" "}
                      {/* The link belongs to the answer as a whole, so it
                          trails the last paragraph rather than every one. */}
                      {item.link && i === paragraphs.length - 1 ? (
                        <a
                          href={item.link.href}
                          className={
                            artiss
                              ? "font-semibold text-blush-deep underline decoration-blush-deep/40 underline-offset-4 hover:decoration-blush-deep"
                              : "font-medium text-blue-600 underline decoration-blue-600/40 underline-offset-4 hover:decoration-blue-600"
                          }
                        >
                          {item.link.label}
                        </a>
                      ) : null}
                    </p>
                  ))}
                </div>
              </div>
            </dd>
          </div>
        );
      })}
    </dl>
  );
}
