import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

const GUEST_ONLY_PATHS = ["/", "/login", "/register"];
const PROTECTED_PREFIXES = ["/dashboard", "/onboarding", "/profile"];

// Route guard: gates on the presence of the httpOnly refresh_token cookie
// set by the API on login. This is a UX-level redirect only — every
// protected API call is still authorized independently by the backend via
// the short-lived access token.
export function proxy(request: NextRequest) {
  const token = request.cookies.get("refresh_token")?.value;
  const { pathname } = request.nextUrl;

  const isProtected = PROTECTED_PREFIXES.some((prefix) => pathname.startsWith(prefix));
  if (isProtected && !token) {
    const loginUrl = new URL("/login", request.url);
    loginUrl.searchParams.set("from", pathname);
    return NextResponse.redirect(loginUrl);
  }

  if (GUEST_ONLY_PATHS.includes(pathname) && token) {
    return NextResponse.redirect(new URL("/dashboard", request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/", "/login", "/register", "/dashboard/:path*", "/onboarding/:path*", "/profile/:path*"],
};
