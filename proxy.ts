import { NextResponse, type NextRequest } from "next/server";

// Quick redirect for visitors with no admin cookie at all. The real check
// (sealed session + database) runs in every admin page and server action.
export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  if (pathname === "/admin/login") return NextResponse.next();
  if (!request.cookies.has("red_admin")) {
    return NextResponse.redirect(new URL("/admin/login", request.url));
  }
  return NextResponse.next();
}

export const config = {
  matcher: ["/admin", "/admin/:path*"],
};
