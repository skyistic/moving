import type { Metadata } from "next";

// Only reachable on localhost and *.vercel.app preview hosts — in production
// middleware.ts rewrites artfol./devnote. to their own routes and sends every
// other host to artiss.com, so nothing real lands here. It exists so both
// sites can be opened during development without juggling hostnames.
export const metadata: Metadata = {
  title: "Artiss — sites",
  robots: { index: false, follow: false },
};

const sites = [
  { path: "/artfol", host: "artfol.artiss.com" },
  { path: "/devnote", host: "devnote.artiss.com" },
];

export default function SiteIndex() {
  return (
    <main className="mx-auto max-w-xl px-6 py-24">
      <h1 className="font-display text-2xl tracking-tight">Artiss — sites</h1>
      <p className="mt-3 text-[17px] leading-7 text-ink/60">
        Each of these is served from its own subdomain in production. Open the
        host directly to exercise the middleware, or the path to skip it.
      </p>
      <ul className="mt-8 divide-y divide-ink/10">
        {sites.map(({ path, host }) => (
          <li key={path} className="flex flex-wrap items-baseline gap-x-4 py-4">
            <a
              href={path}
              className="text-[19px] font-semibold underline decoration-ink/30 underline-offset-4 hover:decoration-ink"
            >
              {path}
            </a>
            <span className="text-[15px] text-ink/50">{host}</span>
          </li>
        ))}
      </ul>
    </main>
  );
}
