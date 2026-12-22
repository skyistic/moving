import { NextResponse, type NextRequest } from "next/server";

// One Next app serving several subdomains. The leftmost label of the Host
// header picks the route, and the mapping is an internal rewrite rather than a
// redirect, so the address bar keeps showing devnote.artiss.com rather than
// devnote.artiss.com/devnote.
//
// Doing the host read here rather than via headers() inside the page is what
// keeps both pages static: next.config.ts sets `cacheComponents: true`, and
// reading request state in a Server Component would opt the whole page into
// dynamic rendering. Proxy runs before the route resolves, so the prerenders
// are untouched.
//
// This is the `proxy` file convention — the old `middleware` name is
// deprecated as of Next 16.
const SITES: Record<string, string> = {
  artfol: "/artfol",
  devnote: "/devnote",
};

/** Hosts with no site of their own that should still reach the dev index. */
function isDevHost(host: string) {
  return (
    host === "localhost" ||
    host === "127.0.0.1" ||
    host === "[::1]" ||
    // Vercel preview deployments (moving-git-<branch>-<team>.vercel.app) —
    // without this they'd be redirected away and previews would be untestable.
    host.endsWith(".vercel.app")
  );
}

export function proxy(request: NextRequest) {
  // Strip the port: artfol.localhost:3000 has to resolve the same as
  // artfol.artiss.com.
  const host = (request.headers.get("host") ?? "")
    .split(":")[0]
    .toLowerCase();

  const site = SITES[host.split(".")[0]];
  if (site) {
    // nextUrl.search carries query strings (campaign tags, Analytics params)
    // through the rewrite instead of dropping them at the door.
    return NextResponse.rewrite(
      new URL(site + request.nextUrl.search, request.url),
    );
  }

  if (isDevHost(host)) return NextResponse.next();

  // Not a host we serve — send it to the product rather than 404ing.
  return NextResponse.redirect("https://artiss.com");
}

// Only the root path needs mapping: both sites are a single page, and the
// [...slug] catch-all already bounces every other path back to "/", which
// re-enters this proxy with the same Host header. Limiting the matcher also
// keeps _next/*, the icons and /manifest.webmanifest out of it entirely.
export const config = { matcher: "/" };
