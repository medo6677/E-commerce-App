import { getToken } from "next-auth/jwt";
import { headers } from "next/headers";
import { NextRequest } from "next/server";

// Read decoded JWT from request headers
export async function getUserToken() {
  const headersList = await headers();
  const proto = headersList.get("x-forwarded-proto") ?? "http";
  const host = headersList.get("host") ?? "localhost:3000";

  const req = new NextRequest(`${proto}://${host}`, {
    headers: headersList,
  });

  // Match secure cookie in production
  return getToken({
    req,
    secret: process.env.NEXTAUTH_SECRET || process.env.AUTH_SECRET,
    secureCookie: proto === "https",
  });
}
