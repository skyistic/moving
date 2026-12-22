import type { Metadata } from "next";
import type { ReactNode } from "react";
import FaqAccordion from "../components/faq-accordion";
import JoinOutro from "../components/join-outro";

export const metadata: Metadata = {
  title: "Artiss Shop is joining Artfol",
  description:
    "Artiss Shop and Artfol are coming together under one platform, Artiss.com, in the first quarter of 2027. What's changing for your shop, your earnings and your payouts.",
};

// Served on devnote.artiss.com — Charlie's letter to existing Artiss Shop
// artists.
//
// Styled to artiss.com rather than to the Artfol announcement next door: the
// product's lilac-white canvas, white rounded cards on a soft diffuse shadow,
// pill controls, Outfit headings over Plus Jakarta Sans body, and the pastel
// accent set cycling through the feature tiles. Those tokens are defined in
// app/globals.css under "artiss.com design system" and are additive, so the
// Artfol letter keeps its own warm-grey editorial look untouched.

/** The twelve things landing on Artiss.com through 2027. */
const features: { name: string; text: string }[] = [
  {
    name: "Customisable storefronts",
    text: "Make your shop your own with greater control over your profile, product layouts, collections and storefront appearance.",
  },
  {
    name: "Flexible payouts",
    text: "Withdraw your available earnings directly from your artist dashboard, with more payment methods to choose from and no need to wait an entire month to get paid!",
  },
  {
    name: "Portfolio & gallery",
    text: "Showcase your favourite artwork alongside your products, commissions and social links, bringing everything together under one personalised page.",
  },
  {
    name: "Self-service merchandise creation",
    text: "Browse our product catalogue, upload your artwork, customise products and publish them directly to your storefront whenever you'd like.",
  },
  {
    name: "Commissions",
    text: "Offer art commissions directly through your profile, set your own prices and manage requests from your customers.",
  },
  {
    name: "Tips",
    text: "Give your supporters an easy way to contribute directly to your creative journey.",
  },
  {
    name: "Digital goods",
    text: "Sell digital products such as wallpapers, brushes, tutorials, downloadable artwork and more.",
  },
  {
    name: "Creator-fulfilled products",
    text: "Sell your own independently produced merchandise, handmade items and physical artwork alongside products fulfilled by Artiss.",
  },
  {
    name: "Adoptables",
    text: "List and sell original character designs directly through your storefront.",
  },
  {
    name: "Expanded product catalogue",
    text: "We're working on introducing a wider range of merchandise, including new accessories and more ways to bring your artwork to life.",
  },
  {
    name: "Crowdfunding campaigns",
    text: "Launch more ambitious physical products through crowdfunding campaigns, allowing your community to help bring your ideas to life while reducing the financial risk of upfront production.",
  },
  {
    name: "Improved artist dashboard",
    text: "Manage your products, track your sales, view detailed insights and access your earnings across all the different ways you earn through Artiss.",
  },
];

const faqs: {
  question: string;
  answer: string | string[];
  link?: { label: string; href: string };
}[] = [
  {
    question: "Do I need to do anything right now?",
    answer: [
      "Nope! Your existing shop will continue running as usual, and there's nothing you need to do at this stage.",
      "We'll be keeping you updated throughout the transition and will send you a separate email with everything you need to get started.",
    ],
  },
  {
    question: "What will happen to my existing shop and products?",
    answer: [
      "We've already transferred your existing products, designs and collections over to Artiss.com, so you can actually head over and check out your new storefront now!",
      "You won't need to recreate your shop or upload everything again. You'll also have much more flexibility to customise your storefront, rearrange your products and organise your collections however you'd like.",
    ],
    link: { label: "Explore Artiss.com", href: "https://artiss.com" },
  },
  {
    question: "Will there be any changes to how much I earn?",
    answer: [
      "As part of the transition, we're developing a new merchandise earnings model that will give you greater control over your earnings, including the ability to set your own product prices.",
      "With the new model, we'll ensure that you earn the same or more per sale from your existing products at their current prices.",
      "We're still finalising the details, but we'll provide a transparent breakdown of how the new model works, alongside a comparison of your existing and new earnings, before asking you to accept any updated terms.",
      "Your existing earnings arrangements will continue as usual in the meantime, and you'll still be able to track your sales and earnings through the Artiss artist portal.",
    ],
  },
  {
    question: "Will there be any changes to how I get paid?",
    answer: [
      "We're working towards a more flexible payout system that will allow you to withdraw your available earnings directly from your artist dashboard, without having to wait an entire month for your next payout.",
      "We're also expanding the range of payment methods available, making it easier for you to receive your earnings wherever you are in the world.",
      "We'll continue supporting existing payout arrangements throughout the transition period, and any outstanding earnings will still be paid to you.",
    ],
  },
  {
    question: "When will the migration happen?",
    answer: [
      "We're aiming to fully migrate Artiss.shop over to Artiss.com during the first quarter of 2027.",
      "We'll make sure you're kept in the loop every step of the way, with clear communication and plenty of notice before any changes take place. We want to make the transition as smooth and straightforward as possible for everyone, with no surprises!",
    ],
  },
  {
    question: "Will my existing links still work?",
    answer:
      "Yes! As part of the migration, we'll automatically redirect existing Artiss.shop storefront and product links to their corresponding pages on Artiss.com, so you won't need to worry about previously shared links.",
  },
  {
    question: "Will the Artiss team still help me create products?",
    answer: [
      "Absolutely! Our team will continue to be available to help you with product creation, collection launches, mockups and anything else you might need.",
      "The new platform will also give you the option to browse our product catalogue, upload your designs and create and publish products yourself, whenever you'd like.",
      "How involved you'd like to be is entirely up to you!",
    ],
  },
  {
    question: "Will Artiss still handle production, shipping and customer service?",
    answer:
      "Yes! For merchandise fulfilled through Artiss, we'll continue handling production, fulfilment, shipping and customer support as we do today.",
  },
  {
    question: "What will happen to the existing artist portal?",
    answer: [
      "Our existing artist portal will remain accessible throughout the transition.",
      "Eventually, everything will be brought together within your new Artiss.com dashboard, where you'll be able to manage your products, track your sales and view your earnings across the platform.",
    ],
  },
  {
    question: "What if I already have an Artfol account?",
    answer: [
      "You'll be able to continue using your existing Artfol account!",
      "Please let us know your Artfol username when requesting early access so we can help connect your existing storefront to your account.",
    ],
  },
  {
    question: "Do I have to use the social media features?",
    answer: [
      "Not at all! We know many of you already have established communities across other platforms.",
      "You're more than welcome to use Artiss exclusively as your storefront. However, we'd love to see you sharing your artwork, interacting with the community and discovering other artists if it's something you'd enjoy!",
    ],
  },
  {
    question: "Will I still own my artwork?",
    answer: [
      "Absolutely. You'll continue to retain full ownership and copyright of your artwork.",
      "Our commitment to supporting independent artists and respecting their creative ownership remains at the heart of everything we do.",
    ],
  },
  {
    question: "Will Artiss remain a human-art-only platform?",
    answer:
      "Yes! Both Artiss Shop and Artfol share the same commitment to supporting human artists, and AI-generated artwork will continue to be prohibited on the platform.",
  },
];

// The spine of the letter. A section with no `heading` keeps the two-column
// grid but leaves the left column empty, so its copy sits on the same measure
// as every other row rather than jumping the gutter.
const sections: {
  heading?: string;
  id?: string;
  paragraphs?: string[];
  /** Renders the 12-item `features` grid under the copy. */
  features?: boolean;
  /** Renders the `faqs` accordion in the right column. */
  faq?: boolean;
  signoff?: string[];
}[] = [
  {
    paragraphs: [
      "Hi everyone, Charlie here!! (づ｡◕‿◕｡)づ",
      "Over the past few years, we've had the opportunity to work with so many incredibly talented artists, helping you bring your artwork to life through merchandise and product collections! Throughout this time, we've been thinking about how we can do even more to support you and make it easier for artists to earn a living from their creativity and connect with their communities.",
      "For a while now, we've been speaking with the team at Artfol, a social media platform for artists, and we've realised just how closely aligned we are in our vision for supporting independent artists.",
      "After many exciting conversations, we've decided that in the first quarter of 2027, we'll be bringing Artiss Shop and Artfol together under one platform, Artiss.com!",
    ],
  },
  {
    heading: "A little about Artfol",
    id: "artfol",
    paragraphs: [
      "Some of you may already be familiar with Artfol! Founded in 2020, Artfol is a no-AI social media platform built specifically for artists, offering an alternative to traditional social media platforms and a space for creatives to share their artwork, connect with one another and grow their audience.",
      "Over the past six years, they've built a community of over 500,000 registered users, with millions of artworks shared and thousands of community challenges and events hosted.",
      "We believe that by bringing our two platforms together, we can do so much more for both of our communities.",
    ],
  },
  {
    heading: "Our vision for Artiss.com",
    id: "vision",
    paragraphs: [
      "Our vision is to create an all-in-one platform for artists, bringing together everything you need to showcase your artwork, connect with other artists and earn from your art in a community that supports you!",
      "A space that's uniquely yours, where you can showcase your portfolio, design and sell merchandise, offer commissions, receive tips and bring together all the different ways you earn from your creativity under one link.",
      "Up until now, much of what we've done at Artiss has been centred around individual collaborations and merchandise collections. Moving forward, we really want to give you something that feels like your very own shop.",
    ],
  },
  {
    heading: "What's coming to Artiss.com?",
    id: "whats-coming",
    paragraphs: [
      "One of the things we're most excited about is introducing more ways for you to earn from your artwork, from commissions and tips to digital goods, adoptables and much more, all from your own storefront!",
      "We're also introducing a whole range of new tools to give you greater creative freedom, flexibility and control over how you run your shop.",
      "You'll also have access to all of Artfol's existing social features, including sharing artwork, participating in community challenges, connecting with other creatives and discovering new artists. These features are entirely optional, but we'd absolutely love to see you getting involved in the community if it's something you'd enjoy!",
      "Here's a little look at some of the things we're working on introducing throughout 2027!",
    ],
    features: true,
  },
  {
    heading: "Frequently asked questions",
    id: "faq",
    faq: true,
  },
  {
    heading: "Early access is open! 🎉",
    id: "early-access",
    paragraphs: [
      "We're excited to give our existing artists early access to Artiss.com ahead of the official migration!",
      "If you'd like to start customising your profile, organising your storefront and playing around with some of the new features, simply reply to our announcement email or contact us at team@artiss.shop, and we'll help get you set up.",
      "Please keep in mind that we're still actively developing the platform, so some features, including the new artist dashboard and payment functionality, won't be available during early access.",
    ],
  },
  {
    heading: "We'd love to hear from you!",
    paragraphs: [
      "We'd love for you to be involved in shaping the future of Artiss.com, and your feedback at this stage is incredibly valuable to us.",
      "If there's anything you've always wanted us to introduce, something you think we could improve or a feature that would make your life easier as an artist, we'd genuinely love to hear about it!",
      "Finally, I just wanted to say a huge thank you to every single one of you who's been part of Artiss Shop so far. Whether you've been with us since the beginning or have only recently joined, you've all played a part in making this possible.",
      "We've got a lot of exciting things planned for 2027, and I can't wait to share more with you all soon! ♡",
    ],
    signoff: ["Charlie", "Founder & CEO, Artiss"],
  },
];

// The pastel accents rotate across the feature tiles — artiss.com never lets
// the UI settle on one brand colour, it cycles the set so the page reads as a
// community rather than a product.
const ACCENTS = [
  { chip: "bg-blush/35", ink: "text-blush-deep" },
  { chip: "bg-orchid/35", ink: "text-orchid-deep" },
  { chip: "bg-butter/45", ink: "text-butter-deep" },
  { chip: "bg-lagoon/25", ink: "text-lagoon" },
] as const;

/** The rounded panel every section sits in — white, on a white page, held
 *  apart by a lilac hairline and the barely-there product shadow. */
function Card({ children }: { children: ReactNode }) {
  return (
    <div className="rounded-card border border-line bg-surface p-7 shadow-soft sm:p-10">
      {children}
    </div>
  );
}

export default function Devnote() {
  return (
    // `site-artiss` is what flips the <html> background to the lilac canvas —
    // see app/globals.css. font-body puts Plus Jakarta Sans under the whole
    // page; headings opt up to Outfit with font-heading.
    <div className="site-artiss flex-1 bg-surface font-body text-ink-deep">
      <main className="mx-auto max-w-4xl px-5 pt-6 sm:px-8 sm:pt-10">
        {/* Hero — the product's banner: one wide pastel-wash panel with the
            art inset, the headline over it, and the action pair underneath.
            Not a page header, a card like everything else. */}
        <header className="holo-banner rounded-panel px-6 py-12 text-center sm:px-12 sm:py-16">
          <h1 className="mx-auto mt-6 max-w-2xl font-heading text-[2rem] leading-[1.05] font-extrabold tracking-tight text-balance sm:text-[2.75rem] lg:text-[3.25rem]">
            Artiss Shop and Artfol are coming together!
          </h1>

          <p className="mx-auto mt-5 max-w-lg text-[16px] leading-7 text-ink-soft sm:text-[17px]">
            The next chapter of Artiss Shop
          </p>

          {/* No actions in the banner — the letter earns them at the foot,
              where the sign-off section carries the same pair. */}
          <img
            src="/foley_shop_artiss_logo.png"
            alt=""
            className="mx-auto mt-10 w-52 sm:mt-12 sm:w-64"
          />
        </header>

        <div className="h-5 sm:h-6" />

        {/* Each section is its own white card floating on the canvas, instead
            of the letter's hairline-ruled rows. */}
        <div className="space-y-5 pb-4 sm:space-y-6">
          {sections.map((section, index) => (
            <section
              key={section.heading ?? `section-${index}`}
              id={section.id}
              className="scroll-mt-8"
            >
              <Card>
                {section.heading ? (
                  <h2 className="font-heading text-[1.4rem] leading-tight font-bold tracking-tight text-balance sm:text-[1.75rem]">
                    {section.heading}
                  </h2>
                ) : null}

                <div className={`space-y-4 ${section.heading ? "mt-5" : ""}`}>
                  {section.paragraphs?.map((text) => (
                    <p
                      key={text}
                      className="text-[16px] leading-7 text-ink-soft sm:text-[17px] sm:leading-8"
                    >
                      {text}
                    </p>
                  ))}
                </div>

                {section.faq ? (
                  <div className={section.heading ? "mt-4" : ""}>
                    <FaqAccordion items={faqs} variant="artiss" />
                  </div>
                ) : null}

                {/* Signed like a profile row — avatar chip, name, role — which
                    is how artiss.com renders a person anywhere on the site. */}
                {section.signoff ? (
                  <div className="mt-7 flex items-center gap-3 border-t border-line pt-6">
                    <span
                      aria-hidden="true"
                      className="flex size-11 shrink-0 items-center justify-center rounded-full bg-blush/35 font-heading text-lg font-bold text-blush-deep"
                    >
                      {section.signoff[0].charAt(0)}
                    </span>
                    <div>
                      <p className="font-heading text-[17px] font-bold">
                        {section.signoff[0]}
                      </p>
                      {section.signoff[1] ? (
                        <p className="text-[14px] leading-6 text-muted">
                          {section.signoff[1]}
                        </p>
                      ) : null}
                    </div>
                  </div>
                ) : null}

              </Card>

              {/* The twelve features break out of the copy card into a tile
                  grid of their own — same radius language, one step smaller. */}
              {section.features ? (
                <ul className="mt-5 grid gap-4 sm:mt-6 sm:grid-cols-2">
                  {features.map(({ name, text }, i) => {
                    const accent = ACCENTS[i % ACCENTS.length];
                    return (
                      <li
                        key={name}
                        // Lilac fill, no shadow — the same treatment the
                        // product-category tiles get on artiss.com.
                        className="rounded-tile bg-canvas p-6 transition-colors hover:bg-sunken"
                      >
                        <span
                          aria-hidden="true"
                          className={`flex size-9 items-center justify-center rounded-full bg-surface ${accent.chip}`}
                        >
                          <span
                            className={`font-heading text-[15px] font-bold ${accent.ink}`}
                          >
                            {i + 1}
                          </span>
                        </span>
                        <h3 className="mt-4 font-heading text-[17px] leading-snug font-bold tracking-tight sm:text-lg">
                          {name}
                        </h3>
                        <p className="mt-2 text-[15px] leading-6 text-muted">
                          {text}
                        </p>
                      </li>
                    );
                  })}
                </ul>
              ) : null}
            </section>
          ))}
        </div>
      </main>

      {/* Outside <main> so it escapes the max-w-4xl column and runs the full
          width of the viewport; see ../components/join-outro. */}
      <div className="pt-6">
        <JoinOutro
          image="/preview_4.png"
          alt="A storefront on Artiss.com"
          headline="Your shop is already waiting"
          ctaLabel="Explore Artiss.com"
          ctaHref="https://artiss.com"
        />
      </div>
    </div>
  );
}
