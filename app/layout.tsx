import type { Metadata } from "next";
import { DM_Sans } from "next/font/google";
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

export const metadata: Metadata = {
  title: "Artfol is joining Artiss",
  description:
    "Artfol is becoming Artiss. Here's what's changing, what's staying the same, and what happens next.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${dmSans.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col text-ink">
        <SmoothScroll />
        {children}
        <Analytics />
      </body>
    </html>
  );
}
