import { clerkMiddleware } from "@clerk/nextjs/server";
import { NextResponse } from "next/server";

export default clerkMiddleware((auth, req) => {
  const url = req.nextUrl.clone();

  // Check if we're running on admin port (3005) - this is the primary indicator
  const isAdminPort = url.port === "3005";
  const isUserPort = url.port === "3000" || url.port === "3001";

  // Only consider admin mode if we're actually on the admin port
  // This prevents environment variable persistence issues
  const isAdmin = isAdminPort;

  // If running on admin port (3005), redirect root to admin dashboard
  if (isAdmin && url.pathname === "/") {
    url.pathname = "/admin";
    return NextResponse.redirect(url);
  }

  // If running on admin port (3005), block non-admin routes (but allow static files)
  if (
    isAdmin &&
    !url.pathname.startsWith("/admin") &&
    !url.pathname.startsWith("/api") &&
    !url.pathname.startsWith("/_next") &&
    !url.pathname.startsWith("/cars/") &&
    !url.pathname.startsWith("/public/") &&
    !url.pathname.match(/\.(jpg|jpeg|png|gif|svg|webp|avif|ico)$/i)
  ) {
    url.pathname = "/admin";
    return NextResponse.redirect(url);
  }

  // If running in user mode (port 3000/3001), block admin routes (redirect to home)
  if (isUserPort && url.pathname.startsWith("/admin")) {
    url.pathname = "/";
    return NextResponse.redirect(url);
  }
});

export const config = {
  matcher: [
    // Skip Next.js internals and all static files, unless found in search params
    "/((?!_next|[^?]*\\.(?:html?|css|js(?!on)|jpe?g|webp|png|gif|svg|ttf|woff2?|ico|csv|docx?|xlsx?|zip|webmanifest)).*)",
    // Always run for API routes
    "/(api|trpc)(.*)",
  ],
};
