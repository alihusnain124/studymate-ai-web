import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

// Route guard: gates on the presence of the httpOnly refresh_token cookie
// set by the API on login. This is a UX-level redirect only — every
// protected API call is still authorized independently by the backend via
// the short-lived access token.
export function proxy(request: NextRequest) {
  const token = request.cookies.get("refresh_token")?.value;

  if (!token) {
    const loginUrl = new URL("/login", request.url);
    loginUrl.searchParams.set("from", request.nextUrl.pathname);
    return NextResponse.redirect(loginUrl);
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/dashboard/:path*", "/onboarding/:path*"],
};
