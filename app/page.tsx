import type { Metadata } from "next";
import type { ReactNode } from "react";
import FaqAccordion from "./components/faq-accordion";
import FeatureShowcase, { type Feature } from "./components/feature-showcase";
import JoinOutro from "./components/join-outro";
import TopBar from "./components/top-bar";

export const metadata: Metadata = {
  title: "What is Artiss?",
  description:
    "Artfol and Artiss Shop are joining forces to become Artiss.com in Q1 2027. What's happening, why, and what it means for your account.",
};

// Same editorial design as the root announcement: each section is a row with
// the heading in a narrow left column and the copy in a wide right one, under
// a hairline rule. The FAQ is the last row on this version.
// Paragraphs in [square brackets] are unfinished draft notes and render muted
// so they're easy to spot while writing.
// The year-by-year strip under "Timeline": huge year, bold title, short
// blurb, with the image on the opposite side each row, filling a square frame
// (cropped with object-cover). A year with no image drops the two columns and
// centers its copy instead.
const years: {
  year: string;
  title: string;
  text: ReactNode;
  image?: string;
  /** Grayed footnote under the photo. */
  caption?: string;
}[] = [
  {
    year: "2020",
    title: "Artfol as an idea",
    text: "After years of being part of the Instagram art community, sharing my work and connecting with fellow artists, I began to realize there was a real need for a different kind of platform, one built specifically for artists and their communities. That's where the idea for Artfol was born: a human-centered space where artists can connect, support one another, take part in creative challenges, and make meaningful friendships.",
    image: "/images/timeline-2020.png",
    caption: "Early prototype, taken on 8.24.2020",
  },
  {
    year: "2021",
    title: "Artfol launches",
    text: "Artfol launched on iOS and Android, reaching #17 in the Social Networking app charts and gaining significant traction across social media. However, the surge in popularity came with its challenges. The high volume of traffic led to several server issues, and scaling our infrastructure to meet the sudden demand proved to be a major challenge.",
    image: "/images/timeline-2021.png",
    caption: "Screenshots taken from Artfol during 2021 launch",
  },
  {
    year: "2022",
    title: "Artfol Web",
    text: "We finally brought Artfol to the browser, making the platform more accessible and uploading artwork easier than ever. With roughly half of all artwork being uploaded through the website, it quickly became an important part of how the community shared their artwork.",
    image: "/images/timeline-2022.png",
    caption: "Artfol website closed beta, 20.12.2022",
  },
  {
    year: "2023",
    title: "Foley joins Artfol",
    text: "Foley arrives as Artfol’s official mascot! Inspired by Artfol’s original theme color (#EC7480), Foley was chosen to represent our community. The first version was created by Rikowski, and now Xenorha is bringing Foley to life with beautiful new illustrations!",
    image: "/images/timeline-2023.png",
    caption: "Original Foley illustration by Rikowski, 18.07.2023",
  },
  {
    year: "2024",
    title: "Launching a brand new app",
    text: "2024 was a fresh start for Artfol. After using the same codebase since 2020, it was time to build a brand-new mobile app. It was also a valuable learning journey for me as a software engineer. Alongside the relaunch, we began reaching out to brands and secured our first major partnership with XP-Pen!",
    image: "/images/timeline-2024.png",
    caption: "Promotional post for new app 31.08.2024",
  },
  {
    year: "2025",
    title: "Hosting the Global Comic Awards",
    text: "Being able to host the Global Comic Awards in collaboration with Clip Studio Paint was so exciting! It was a huge honor to be able to celebrate the incredible talent of comic artists from around the world, and we ended up getting over 900 entries!",
    image: "/images/timeline-2025.png",
    caption: "Global Comic Awards 01.09.2025",
  },
  {
    year: "2026",
    title: "More events, more features",
    text: "Our goal this year was to host more events and collaborations, which we did, working with Clip Studio Paint again, as well as hosting a contest with Lollipopins and launching a campaign with Vograce. We also upped our social media content, creating more Foley illustrations and engaging more with our followers.",
    image: "/images/timeline-2026.png",
    caption: "Posts and events shared on @artfolapp",
  },
  {
    year: "2027",
    title: "Artfol and Artiss Shop become Artiss.com",
    text: "In Q1 2027, Artfol and Artiss Shop come together, bringing our communities under one platform with even more ways to share, discover, connect and earn from your art.",
  },
];

// The roadmap strip: a hairline down the middle, months on the left of it and
// the work on the right. Each month owns a block of scroll tall enough that its
// label pins to the middle of the viewport for the whole block, then hands off
// to the next month as the block scrolls out.
// NOTE: which month each item lands in is a placeholder — the titles come from
// what's promised in the copy above, but nothing here is a committed date.
const roadmap: {
  month: string;
  year: string;
  items: { title: string; text: ReactNode }[];
}[] = [
  {
    month: "Jan",
    year: "2027",
    items: [
      {
        title: "Artiss.com launches",
        text: "Artfol and Artiss Shop come together as one platform. Log in with your existing account and everything is where you left it.",
      },
      {
        title: "Groups return",
        text: "One of the most requested features comes back, rebuilt for the new platform.",
      },
    ],
  },
  {
    month: "Feb",
    year: "2027",
    items: [
      {
        title: "Scaling the marketplace",
        text: "Digital downloads, adoptables and other ways to buy and sell, beyond prints and merch.",
      },
    ],
  },
  {
    month: "Mar",
    year: "2027",
    items: [
      {
        title: "Full profile customisation",
        text: "Rearrange, hide and organise your profile tabs however you like.",
      },
    ],
  },
  {
    month: "Apr",
    year: "2027",
    items: [
      {
        title: "Wallpapers for everyone",
        text: "More colors and wallpapers for free users, with custom uploads for Prisma.",
      },
      {
        title: "Upgraded infrastructure",
        text: "The groundwork for a faster, more reliable platform as the community grows.",
      },
    ],
  },
  {
    month: "May",
    year: "2027",
    items: [
      {
        title: "Print-on-demand early access",
        text: "The first shops open, with production and shipping handled for you.",
      },
    ],
  },
  {
    month: "Jun",
    year: "2027",
    items: [
      {
        title: "Better discovery",
        text: "New ways to find artists, and new ways to have your own work found.",
      },
    ],
  },
  {
    month: "Jul",
    year: "2027",
    items: [
      {
        title: "Events and challenges",
        text: "A fuller calendar of community challenges, contests and collaborations.",
      },
    ],
  },
  {
    month: "Aug",
    year: "2027",
    items: [
      {
        title: "Shops open to everyone",
        text: "Print-on-demand comes out of early access for the whole community.",
      },
    ],
  },
];

// "The new look": pick one on the right, the picture on the left changes.
// Every one has its screenshot now; a `tone` block stands in for any that
// lose theirs.
const newLook: Feature[] = [
  {
    title: "Community",
    text: "Threads, challenges and the artists you follow, all in one feed.",
    image: "/preview_1.png",
  },
  {
    title: "Your profile, your way",
    text: "Rearrange, hide and organise your tabs, with more colors and wallpapers than ever.",
    image: "/preview_2.png",
    // Keeps the customisation panel in frame rather than the empty wallpaper.
    align: "object-right-top",
  },
  {
    title: "A shop built your way",
    text: "Prints, merch and digital goods, with production and shipping handled for you.",
    image: "/preview_3.png",
  },
  {
    title: "A digital marketplace",
    text: "Commissions, donations and digital sales, paid straight to you through Artiss.",
    image: "/preview_5.png",
  },
];

// "Features" — what's coming to the platform, as a single-column list: the
// name set in the display face with a line about it underneath. Ordered by
// where each one lands, so the posting and discovery features come first, then
// the shop, then the platform-wide ones.
const featureList: { name: string; text: string }[] = [
  {
    name: "Multi-image posting for free users",
    text: "This has been one of our most requested features, and we're excited to say it's on our roadmap for 2027!",
  },
  {
    name: "Improved discoverability",
    text: "Showing you topics and art you want to see while staying true to our community-first values.",
  },
  {
    name: "Increased product catalogue for shops",
    text: "More to put your art on, from prints and stickers through to clothing, accessories and homeware.",
  },
  {
    name: "Art Groups",
    text: "Bringing back a much-loved feature, rebuilt for the new platform with more ways to connect and share.",
  },
  {
    name: "Print on demand",
    text: "Anyone can turn their art into products and sell them, with no upfront cost and nothing to store or ship.",
  },
  {
    name: "Expanding the marketplace",
    text: "New ways to earn! Including selling adoptables, offering memberships and sharing exclusive content with your supporters.",
  },
  {
    name: "Drafts",
    text: "Start a post, save it and come back to it later, so nothing has to go up before you're happy with it.",
  },
  {
    name: "Display names",
    text: "Set a display name separate from your username, and change it whenever you like.",
  },
  {
    name: "Stronger scraping defenses",
    text: "More protection for the work you post, making it harder for your art to be scraped off the platform.",
  },
  {
    name: "Critique posts",
    text: "Ask for feedback outright, so the comments you get are the kind you were actually after.",
  },
  {
    name: "Better insights",
    text: "See how your work is doing: what's being viewed, saved and shared, and who it's reaching.",
  },
  {
    name: "Gifting Prisma",
    text: "Buy Prisma for someone else, whether that's a friend, a mutual or a prize for your own contest.",
  },
  {
    name: "Stronger AI moderation and flagging system",
    text: "Faster, more accurate moderation, so reports are dealt with quickly and the community stays a good place to be.",
  },
];

// The FAQ, rendered by ./faq-accordion as a one-at-a-time accordion. An answer
// may end in a link; `link` renders after the answer text, styled like the
// hero's Kezui link.
const faqs: {
  question: string;
  answer: string;
  link?: { label: string; href: string };
}[] = [
  {
    question: "When does Artiss.com launch?",
    answer:
      "Artfol and Artiss Shop come together as Artiss.com in Q1 2027. You'll get plenty of notice before anything changes.",
  },
  {
    question: "Will you still be in charge of the platform?",
    answer:
      "Yes. I'll keep leading development of the platform just as I have for the past few years, now with a bigger team behind it.",
  },
  {
    question: "Are the terms or community guidelines changing?",
    answer: "No, everything stays exactly as it is.",
  },
  {
    question: "Will my account and everything on it carry over?",
    answer:
      "Yes. Your artwork, profile, followers and features all carry over untouched. Log in with your existing account and pick up right where you left off.",
  },
  {
    question: "Do I have to sell anything?",
    answer:
      "Not at all. Print-on-demand is there if you want it, and nothing about sharing your work and taking part in the community depends on it.",
  },
  {
    question: "What will happen to Prisma?",
    answer:
      "Prisma isn't going anywhere! We'll be keeping the subscription while adding more benefits, including custom profile backgrounds and early access to upcoming features like Print on Demand.",
  },
  {
    question: "If I'm a free user, will I get any new features?",
    answer:
      "Absolutely! We're bringing wallpapers to free users for the first time, alongside more profile colors and improved editing tools. Everyone will also be able to set and change their display name independently of their username, giving you even more ways to personalise your profile.",
  },
  {
    question: "Are groups coming back?",
    answer:
      "Yes! Groups are returning early next year, alongside the return of fan-favorite features like drafts.",
  },
  {
    question: "What happens to Foley?",
    answer:
      "Foley is coming with us! We've have some new illustration around the site as well as old ones, see if you can spot them all!",
  },
  {
    question: "I have feedback or thoughts, where can I leave them?",
    answer: "We welcome any and all feedback, especially in the early stages of the migration. Your comments and ideas will help shape what Artiss.com becomes.",
    link: { label: "Leave them here", href: "https://artiss.com/feedback" },
  },
];

const sections: {
  heading: string;
  /** Anchor target for the top bar. Gets scroll-margin from globals.css. */
  id?: string;
  /** Lead line above the copy, set larger than body text. */
  subheading?: string;
  paragraphs?: string[];
  bullets?: string[];
  /** Copy that follows the bullet list. */
  afterBullets?: string[];
  /** Pill button rendered after the copy. */
  cta?: { label: string; href: string };
  /** Sign-off line, set in the display face. */
  signoff?: string;
  /** Renders the pick-a-feature showcase after the copy, full width. */
  features?: boolean;
  /** Renders the single-column list of features, full width. */
  featureList?: boolean;
  /** Renders the FAQ list after the copy. */
  faq?: boolean;
  /** Renders the month-by-month roadmap strip after the copy, full width. */
  roadmap?: boolean;
  /** Renders the year-by-year timeline strip after the copy, full width. */
  timeline?: boolean;
}[] = [
  {
    heading: "The start of Artfol",
    paragraphs: [
      "Artfol started as a passion project after I'd spent a decade on Instagram. What really pushed me to build it was art challenges. I joined plenty myself, but I always thought there had to be a better way to take part in them without relying on hashtags.",
      "Back in 2020, there wasn't really a social platform built for artists. Everyone I knew wanted somewhere to go that wasn't Instagram or Twitter. They wanted a place where sharing your work, joining challenges and being discovered weren't at the mercy of an algorithm built for something else. So I made one.",
      "Since then, we've grown into a community of over 500,000 registered users, with thousands of community challenges and millions of artworks shared. Seeing the artwork, the friendships and the little corners of the community you've built here has been one of the coolest things I've ever been able to experience. I'm incredibly proud of what we've built together, and there's still so much more I want to do for this community.",
    ],
  },
  {
    heading: "What's Planned",
    id: "whats-happening",
    paragraphs: [
      "For a while now, I've been thinking a lot about what comes next for Artfol and how we can do more to support our community.",
      "Over the past few months, I've been speaking with the founder of Artiss Shop, a platform some of you may already be familiar with. They help artists earn from their artwork by giving them the tools and support to launch their own merchandise collections.",
      "The more we spoke, the more we realised that we'd both been working towards the same goal in different ways: supporting artists. We felt that by bringing our two platforms together, we could do so much more for both of our communities.",
      "So today, I'm really excited to announce that in Q1 2027, Artfol and Artiss Shop will be joining forces, combining our two platforms to become Artiss.com.",
    ],
  },
  {
    heading: "Artiss.com and the future of Artfol",
    paragraphs: [
      "Everything you know and love about Artfol will remain at the heart of the platform. Artiss.com will be an evolution of Artfol, with all of your existing artwork, profiles, followers and features carrying over and remaining intact.",
      "With a bigger team and more resources, we can now do even more for our community. Alongside introducing new ways for you to earn from your artwork, we'll be working on many of the things you've been asking for over the years, including:",
    ],
    bullets: [
      "Upgraded infrastructure for a faster, more reliable platform",
      "More ways to customise your profile and express yourself",
      "Better ways to discover artists and be discovered",
      "More community events and challenges",
      "A better, more active Discord",
    ],
    afterBullets: [
      "And this is just the beginning. I really want you all to be a part of shaping what Artiss.com becomes. Your ideas and feedback have always been an important part of building Artfol, and that's something we'll carry forward.",
    ],
  },
  {
    heading: "Why Artiss Shop?",
    paragraphs: [
      "Having spent quite a bit of time speaking with the founder of Artiss Shop, I've realised how much we share in our values, our passion for supporting artists and our vision for what we can build together.",
      "What makes this such a good fit is how well our two platforms complement each other. While Artfol has focused on building a community for artists, Artiss Shop has spent the past three years helping artists make a living from their art. They help artists sell prints, clothing and accessories, taking care of everything from setting up their shops to production and shipping. It's something I've wanted to bring to Artfol for a long time, but it would have taken me years to build from scratch.",
      "Artiss Shop also works with artists who have a combined following of over 10 million. By bringing our communities together, we hope to welcome many more artists and art lovers to the platform, creating more opportunities for everyone here to connect, grow and have their work discovered.",
    ],
  },
  {
    heading: "Becoming Artiss.com",
    paragraphs: [
      "As our two platforms come together, we've decided to bring both Artfol and Artiss Shop under one shared identity. This means Artfol will take on a new name and look as Artiss.com.",
      "Artfol has been a big part of my life since 2020, and I know it's become a familiar and special place for many of you over the years. I understand that a new name might take some getting used to, but I'm really excited to give the platform a fresh look while keeping everything that makes Artfol special.",
      "I also want to reiterate that your account, artwork, followers and everything you've built on Artfol will still be there. You'll be able to log in with your existing account and pick up right where you left off.",
      "And of course, Foley is coming with us too! We're already looking at some fun ways to bring them into the new design.",
    ],
  },
  {
    heading: "Bringing you more features",
    paragraphs: [
      "With a bigger team and more resources, we're able to work on a lot more features for the platform. One of the things we're really excited about is bringing print-on-demand to Artiss.com, giving you the ability to launch your own shop and sell everything from art prints and stickers to clothing and accessories, with production and shipping taken care of for you. This will take some time to fully release, but it's something we're really looking forward to.",
      "There's also a lot coming to the social side of the platform. I'm especially excited about the customisation we've built for the new site. You'll get full profile customisation, so you can rearrange, hide and organise your tabs however you like. This includes introducing more colors and wallpapers for free users, and the ability for Prisma users to upload any wallpaper they choose. We'll also be bringing back some old features like groups, drafts, categories and much more!",
      "There's a lot more in the works, and you can find more of what we're planning in the roadmap below.",
    ],
  },
  {
    heading: "The new look",
    features: true,
  },
  {
    heading: "Help us build Artiss.com",
    subheading: "Early access is now open!",
    paragraphs: [
      "You don't have to wait until the official launch to see what we've been working on. Early access is now open, and you can try out the new platform using your existing Artfol account.",
      "This is still the early days of Artiss.com, and we really want to build it with you. We've added a feedback form to the new site, so please use it to tell us what's working, what's broken and what you'd like to see next. We read every submission, and your feedback will help shape what the platform becomes.",
      "Thank you for being a part of Artfol's journey so far. I'm really excited about what comes next, and I can't wait to share it with you all.",
    ],
    cta: { label: "Try the early access", href: "https://artiss.com" },
    signoff: "— Stefan",
  },
  {
    heading: "FAQ",
    id: "faq",
    faq: true,
  },
  {
    heading: "Roadmap",
    id: "roadmap",
    paragraphs: [
      "A look at what we're building for Artiss.com, from the social side of the platform to the tools that help you earn from your work.",
    ],
    featureList: true,
  },
  // Parked for now: the month-by-month strip below pins dates to features, and
  // we don't want to commit to those yet. The `roadmap` data and its render
  // block are both still in place — put this entry back to bring it in.
  // {
  //   heading: "The roadmap",
  //   id: "roadmap",
  //   paragraphs: [
  //     "We've got a ton of exciting features coming, here's what you can expect to see soon!",
  //   ],
  //   roadmap: true,
  // },
  {
    heading: "Timeline",
    id: "timeline",
    paragraphs: [
      "A retrospective of where Artfol started and where we are now.",
    ],
    timeline: true,
  },
];

// Draft notes wrapped in [brackets] render muted and italic so they can't be
// mistaken for finished copy.
function isDraftNote(text: ReactNode) {
  return (
    typeof text === "string" && text.startsWith("[") && text.endsWith("]")
  );
}

function Copy({ text }: { text: string }) {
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

export default function Announcement() {
  return (
    <div className="flex-1 bg-background text-ink">
      <TopBar />
      {/* pt clears the fixed bar (h-14). */}
      <main className="mx-auto max-w-5xl px-6 sm:px-10">
        {/* Hero — art left, announcement right, like a moving notice. */}
        <header className="flex flex-col items-center gap-10 pt-24 pb-20 sm:flex-row sm:gap-16 sm:pt-32 sm:pb-28">
          <img
            src="https://res.cloudinary.com/dza5otvnx/image/upload/v1796574381/artiss/Foley/Illustration80_ykf25l.png"
            alt=""
            className="w-60 shrink-0 sm:w-80"
          />
          <div className="min-w-0 flex-1 text-center sm:text-left">
            {/* Eyebrow — sized and spaced to read as a label, not as copy
                competing with the headline underneath it. */}
            <p className="text-[13px] font-medium tracking-[0.18em] text-ink/50 uppercase">
              The next chapter of Artfol
            </p>
            {/* A longer headline than the one this replaced, so it steps down
                a size to keep the line count sane in the narrow column. */}
            <h1 className="mt-3 font-display text-4xl leading-[1.05] tracking-tight sm:text-6xl">
              Artfol and Artiss Shop are coming together as Artiss.com
            </h1>
            <p className="mx-auto mt-6 max-w-xl text-[19px] leading-8 text-ink/70 sm:mx-0">
              Hey everyone, Stefan here, but you probably know me as Pocky or{" "}
              <a
                href="https://artiss.com/artist/kezui"
                className="font-medium text-blue-600 underline decoration-blue-600/40 underline-offset-4 hover:decoration-blue-600"
              >
                Kezui
              </a>
              . Over the past few years, we've built something really special
              together with Artfol. Today, I'm excited to share what we've been
              working on and what the next chapter holds for our community.
            </p>
          </div>
        </header>

        {/* The letter — one editorial row per section: hairline rule, heading
            in the narrow left column, copy in the wide right one. */}
        {sections.map((section) => (
          <section
            key={section.heading}
            id={section.id}
            className="border-t border-ink/10 py-12 sm:py-16"
          >
            {/* `featureList` sections break the two-column rule: heading and
                lead line stack centered above the grid instead. */}
            <div
              className={
                section.featureList
                  ? "text-center"
                  : "grid gap-6 sm:grid-cols-[1fr_2.2fr] sm:gap-12"
              }
            >
            {!section.features && <h2 className="font-display text-2xl leading-tight tracking-tight sm:text-3xl">
              {section.heading}
            </h2>}

            <div
              className={`min-w-0 space-y-5 ${
                section.featureList ? "mx-auto mt-4 max-w-xl" : ""
              }`}
            >
              {section.subheading ? (
                <p className="font-display text-2xl tracking-tight">
                  {section.subheading}
                </p>
              ) : null}

              {section.paragraphs?.map((text) => (
                <Copy key={text} text={text} />
              ))}

              {section.bullets ? (
                <ul className="space-y-3">
                  {section.bullets.map((text) => (
                    <li
                      key={text}
                      className="relative pl-6 text-[19px] leading-8"
                    >
                      <span
                        aria-hidden="true"
                        className="absolute top-[0.85em] left-0 h-px w-3.5 bg-ink/40"
                      />
                      <span
                        className={
                          isDraftNote(text)
                            ? "text-ink/35 italic"
                            : "text-ink/80"
                        }
                      >
                        {text}
                      </span>
                    </li>
                  ))}
                </ul>
              ) : null}

              {section.afterBullets?.map((text) => (
                <Copy key={text} text={text} />
              ))}

              {section.cta ? (
                <div className="pt-1">
                  <a
                    href={section.cta.href}
                    className="inline-flex items-center justify-center rounded-full bg-ink px-6 py-3 text-[15px] font-semibold text-paper transition-transform hover:scale-105"
                  >
                    {section.cta.label}
                  </a>
                </div>
              ) : null}

              {section.signoff ? (
                <p className="font-display text-xl tracking-tight text-ink/70">
                  {section.signoff}
                </p>
              ) : null}

              {section.faq ? <FaqAccordion items={faqs} /> : null}

            </div>
            </div>

            {/* The feature picker — full width, outside the two-column grid,
                so the picture gets room to be read. */}
            {section.features ? (
              <div className="">
                <FeatureShowcase items={newLook} />
              </div>
            ) : null}

            {/* The feature list — two columns in a centered measure under the
                centered heading, name over blurb, collapsing to one column on
                small screens. Copy stays left-aligned: centering the blurbs
                would cost more in readability than the symmetry is worth. */}
            {section.featureList ? (
              <ul className="mx-auto mt-10 grid max-w-5xl gap-y-10 sm:mt-14 sm:grid-cols-2 sm:gap-x-16 sm:gap-y-12">
                {featureList.map(({ name, text }) => (
                  <li key={name}>
                    <h3 className="font-display text-xl leading-snug tracking-tight sm:text-2xl">
                      {name}
                    </h3>
                    <p className="mt-2 text-[17px] leading-7 text-ink/70">
                      {text}
                    </p>
                  </li>
                ))}
              </ul>
            ) : null}

            {/* The roadmap strip — full width, outside the two-column grid.
                One hairline down the middle: the month on the left of it,
                pinned to the middle of the viewport for as long as its block
                is passing through, and that month's work on the right of it,
                scrolling past normally. Each block gets a min height so even
                a one-item month owns enough scroll for the pin to read. */}
            {section.roadmap ? (
              <div className="relative mt-16 sm:mt-24">
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-y-0 left-20 w-px bg-ink/15 sm:left-1/2"
                />
                {roadmap.map(({ month, year, items }) => (
                  <div
                    key={`${month} ${year}`}
                    className="grid min-h-[70vh] grid-cols-[5rem_1fr] sm:grid-cols-2"
                  >
                    <div className="pr-5 text-right sm:pr-12">
                      {/* top-[50vh] plus the half-height shift is what centers
                          the month on screen while it's pinned. */}
                      <div className="sticky top-[50vh] -translate-y-1/2">
                        <p className="font-display text-3xl leading-none tracking-tight sm:text-5xl">
                          {month}
                        </p>
                        <p className="mt-1 text-sm tracking-wide text-ink/40 sm:text-base">
                          {year}
                        </p>
                      </div>
                    </div>

                    {/* The gap here is what spaces the ten items down the
                        strip. */}
                    <ul className="flex flex-col justify-center gap-16 py-12 pl-5 sm:gap-24 sm:pl-12">
                      {items.map(({ title, text }) => (
                        <li key={title} className="relative">
                          {/* Sits on the line: -left-N cancels the ul's
                              padding, then half the dot's own width. */}
                          <span
                            aria-hidden="true"
                            className="absolute top-2.5 -left-5 size-2.5 -translate-x-1/2 rounded-full bg-ink sm:top-3 sm:-left-12"
                          />
                          <h3 className="font-display text-2xl tracking-tight sm:text-3xl">
                            {title}
                          </h3>
                          <p
                            className={`mt-2 max-w-xs text-[17px] leading-7 sm:max-w-sm ${
                              isDraftNote(text)
                                ? "text-ink/35 italic"
                                : "text-ink/70"
                            }`}
                          >
                            {text}
                          </p>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            ) : null}

            {/* The year strip — full width, outside the two-column grid.
                Rows alternate sides: even years put the copy first, odd
                years lead with the image. A year with no picture — 2027, the
                one still ahead of us — gives up the two columns and centers
                instead, so the strip closes on the copy rather than on an
                empty half. */}
            {section.timeline ? (
              <div className="mt-16 space-y-20 sm:mt-24 sm:space-y-28">
                {years.map(({ year, title, text, image, caption }, i) => (
                  <div
                    key={year}
                    className={
                      image
                        ? "grid items-center gap-8 sm:grid-cols-2 sm:gap-16"
                        : "text-center"
                    }
                  >
                    <div className={image && i % 2 ? "sm:order-2" : ""}>
                      <p className="font-display text-7xl leading-none tracking-tight sm:text-8xl">
                        {year}
                      </p>
                      <h3 className="mt-3 font-display text-2xl tracking-tight sm:text-3xl">
                        {title}
                      </h3>
                      <p
                        className={`mt-3 max-w-md text-[17px] leading-7 ${
                          image ? "" : "mx-auto"
                        } ${
                          isDraftNote(text)
                            ? "text-ink/35 italic"
                            : "text-ink/70"
                        }`}
                      >
                        {text}
                      </p>
                    </div>
                    {image ? (
                      <figure className={i % 2 ? "sm:order-1" : ""}>
                        <img
                          src={image}
                          alt={title}
                          className="aspect-square w-full rounded-4xl object-cover"
                        />
                        {caption ? (
                          <figcaption className="mt-2 text-sm text-ink/40">
                            {caption}
                          </figcaption>
                        ) : null}
                      </figure>
                    ) : null}
                  </div>
                ))}
              </div>
            ) : null}
          </section>
        ))}

      </main>

      {/* Sign-off preview — deliberately outside <main> so it escapes the
          letter's max-w-5xl column and runs the full width of the viewport.
          It grows to fill the screen at the end of the page and hands over to
          the join prompt; see ./components/join-outro. */}
      <JoinOutro
        image="/preview_4.png"
        alt="The sign-up page on Artiss.com"
      />
    </div>
  );
}
