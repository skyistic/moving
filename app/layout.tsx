import type { Metadata } from "next";
import { DM_Sans, Outfit, Plus_Jakarta_Sans } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";
import SmoothScroll from "./components/smooth-scroll";

// DM Sans is variable, so every weight the page asks for is a real cut rather
// than a browser-synthesized one.
const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
  style: ["normal", "italic"],
});

// The pair artiss.com itself ships: Outfit for display, Plus Jakarta Sans for
// body. Only the devnote site uses them (via `font-heading` / `font-body`) —
// the Artfol letter stays on DM Sans. Both are variable fonts, so carrying
// them costs two files rather than a weight each.
const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
});

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
});

// Fallback only — this layout is shared by every subdomain, so each page sets
// its own title and description. This shows if one ever forgets to.
export const metadata: Metadata = {
  title: "Artiss",
  description:
    "Artfol and Artiss Shop are coming together under one platform, Artiss.com.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${dmSans.variable} ${outfit.variable} ${jakarta.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col text-ink">
        <SmoothScroll />
        {children}
        <Analytics />
      </body>
    </html>
  );
}
