import type { Href } from "expo-router";

// Mobile routes use the same paths as the web app, except the dashboard, which is the home tab.
const KNOWN_ROUTE_STARTS = ["/courses", "/books", "/plans", "/awards", "/stats", "/notifications", "/settings"];

// The web reader lives at /books/<id>/read; the mobile one at /books/read/<id>.
const WEB_READER_PATH = /^\/books\/([^/?]+)\/read/;

/** Turns a notification's web path into a mobile route, or null when the app has no such screen. */
export function toAppRoute(webPath: string | undefined): Href | null {
  if (!webPath) return null;
  if (webPath === "/dashboard") return "/";

  const readerMatch = webPath.match(WEB_READER_PATH);
  if (readerMatch) return { pathname: "/books/read/[bookId]", params: { bookId: readerMatch[1] } };

  const isKnownRoute = KNOWN_ROUTE_STARTS.some((start) => webPath.startsWith(start));
  if (!isKnownRoute) return null;

  return webPath as Href;
}
