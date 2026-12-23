import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

/**
 * Phantom paths Search Console crawled. Google extracts "/$" and "/&"
 * from React streaming markup; these URLs were never real pages.
 */
const JUNK_PATHS = new Set(["/&", "/$", "/&/", "/$/"]);

function isJunkPath(pathname: string) {
  if (JUNK_PATHS.has(pathname)) return true;

  try {
    return JUNK_PATHS.has(decodeURIComponent(pathname));
  } catch {
    return false;
  }
}

export function proxy(request: NextRequest) {
  if (!isJunkPath(request.nextUrl.pathname)) {
    return NextResponse.next();
  }

  return new NextResponse("Gone", {
    status: 410,
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=86400",
      "X-Robots-Tag": "noindex, nofollow",
    },
  });
}

export const config = {
  matcher: [
    "/((?!_next/static|_next/image|favicon.ico|favicon.png|apple-touch-icon.png|.*\\..*).*)",
  ],
};
