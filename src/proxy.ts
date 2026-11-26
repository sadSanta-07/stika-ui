import { clerkMiddleware } from "@clerk/nextjs/server";

// Reads the session on each request. Nothing is protected here: browsing and using stickers
// needs no login, and only the publish/report/me routes check auth themselves.
export default clerkMiddleware();

export const config = {
  matcher: [
    // Public pages need no server-side auth; only API and Clerk proxy routes run middleware.
    "/(api|trpc)(.*)",
    "/__clerk/(.*)",
  ],
};