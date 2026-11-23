import { clerkMiddleware } from "@clerk/nextjs/server";

// Reads the session on each request. Nothing is protected here: browsing and using stickers
// needs no login, and only the publish/report/me routes check auth themselves.
export default clerkMiddleware();

export const config = {
  matcher: [
    // Skip Next.js internals and static files
    "/((?!_next|[^?]*\\.(?:html?|css|js(?!on)|jpe?g|webp|png|gif|svg|ttf|woff2?|ico|csv|docx?|xlsx?|zip|webmanifest)).*)",
    "/(api|trpc)(.*)",
    "/__clerk/(.*)",
  ],
};