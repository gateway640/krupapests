import { NextRequest, NextResponse } from "next/server";
import { SITE_CONFIG } from "@/data/site";

const CANONICAL_HOST = new URL(SITE_CONFIG.domain).hostname.toLowerCase();
const APEX_HOST = CANONICAL_HOST.replace(/^www\./, "");

export function middleware(request: NextRequest) {
  if (request.nextUrl.hostname.toLowerCase() !== APEX_HOST) {
    return NextResponse.next();
  }

  const canonicalUrl = request.nextUrl.clone();
  canonicalUrl.hostname = CANONICAL_HOST;
  canonicalUrl.protocol = "https:";

  return NextResponse.redirect(canonicalUrl, 308);
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico).*)"],
};