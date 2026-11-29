import { getToken } from "next-auth/jwt";
import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

const AUTH_ROUTES = ["/login", "/register", "/forget-password"];

// Protect authentication routes
export async function proxy(request: NextRequest) {
  const isSecure =
    request.nextUrl.protocol === "https:" ||
    request.headers.get("x-forwarded-proto") === "https";

  const token = await getToken({
    req: request,
    secret: process.env.NEXTAUTH_SECRET || process.env.AUTH_SECRET,
    secureCookie: isSecure,
  });

  const { pathname } = request.nextUrl;
  const isAuthPage = AUTH_ROUTES.includes(pathname);

  // Redirect logged-in users away
  if (token && isAuthPage) {
    return NextResponse.redirect(new URL("/", request.url));
  }

  // Redirect unauthenticated users to login
  if (!token && !isAuthPage) {
    const loginUrl = new URL("/login", request.url);
    loginUrl.searchParams.set("callbackUrl", pathname);
    return NextResponse.redirect(loginUrl);
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    "/login",
    "/register",
    "/forget-password",
    "/cart",
    "/checkout",
    "/wishlist",
    "/profile/:path*",
    "/allorders/:path*",
  ],
};
