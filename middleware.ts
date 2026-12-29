// middleware.ts: server-side protection for /admin routes, and the closed door on every
// booking route while online booking is off (components/road/booking.ts)
import { NextResponse, type NextRequest } from "next/server";
import { timingSafeEqual } from "crypto";

import { BOOKING_ON } from "@/components/road/booking";

const COOKIE_NAME = "admin_token";

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  if (!BOOKING_ON) {
    if (pathname === "/api/contact") return NextResponse.next();
    if (pathname === "/book") return NextResponse.redirect(new URL("/contact", request.url), 307);
    if (pathname.startsWith("/api/")) return NextResponse.json({ error: "Not found" }, { status: 404 });
    return NextResponse.rewrite(new URL("/page-not-found", request.url));
  }

  // Only gate /admin UI — API routes check Bearer token themselves
  if (!pathname.startsWith("/admin") || pathname.startsWith("/api/admin")) {
    return NextResponse.next();
  }

  const adminToken = process.env.ADMIN_TOKEN ?? "";
  const cookieToken = request.cookies.get(COOKIE_NAME)?.value ?? "";

  if (!adminToken || !cookieToken) {
    return NextResponse.next(); // Let the page handle the token prompt
  }

  try {
    const a = Buffer.from(cookieToken);
    const b = Buffer.from(adminToken);
    if (a.length !== b.length || !timingSafeEqual(a, b)) {
      const res = NextResponse.next();
      res.cookies.delete(COOKIE_NAME); // Clear invalid cookie
      return res;
    }
  } catch {
    return NextResponse.next();
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/admin/:path*", "/book/:path*", "/api/:path*"],
};
