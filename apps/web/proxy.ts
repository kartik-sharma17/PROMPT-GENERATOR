import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { jwtVerify } from "jose";
import { seoPages } from "@/data/seoPages";

const PUBLIC_ROUTES = [
  "/",
  "/login",
  "/terms",
  "/privacy",
  "/clarixLogo.png",
  "/og-banner.png",
  "/signup",
  "/clarixLogo.jpg",
  "/favicon.png",
  "/choose-plan",
  "/verify",
  "/verify-account",
  "/forget-password",
  "/reset-password",
  "/about-us",
  "/contact-us",
  // SEO files – crawlers must be able to read these without logging in
  "/sitemap.xml",
  "/robots.txt",
];

// Keyword landing pages (from data/seoPages.ts) are public automatically.
const SEO_ROUTES = new Set(seoPages.map((p) => `/${p.slug}`));

// Static files (images, fonts, etc.) should never be behind login.
const STATIC_FILE = /\.(png|jpe?g|webp|svg|gif|ico|txt|xml|woff2?)$/i;

async function verifyToken(token: string) {
  try {
    const secret = new TextEncoder().encode(process.env.JWT_SECRET);
    await jwtVerify(token, secret);
    return true;
  } catch {
    return false;
  }
}

export default async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  if (
    PUBLIC_ROUTES.includes(pathname) ||
    SEO_ROUTES.has(pathname) ||
    STATIC_FILE.test(pathname) ||
    pathname.startsWith("/assets") ||
    pathname.startsWith("/verify-account")
  ) {
    return NextResponse.next();
  }

  const token = request.cookies.get("token")?.value;

  if (!token) {
    return NextResponse.redirect(new URL("/login", request.url));
  }

  const isValid = await verifyToken(token);

  if (!isValid) {
    const response = NextResponse.redirect(new URL("/login", request.url));
    response.cookies.delete("token");
    return response;
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!_next|favicon.ico|sitemap.xml|robots.txt).*)"],
};