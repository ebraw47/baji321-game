import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

/** Junk paths Google discovered (GSC 404s). Permanent redirect keeps them out of the index. */
const JUNK_PATHS = new Set(["/&", "/$"]);

export function proxy(request: NextRequest) {
  if (!JUNK_PATHS.has(request.nextUrl.pathname)) {
    return NextResponse.next();
  }

  const url = request.nextUrl.clone();
  url.pathname = "/";
  url.search = "";
  return NextResponse.redirect(url, 308);
}
