import type { Route } from "next";

import type { Coordinates } from "@/types/post";

/** Addresses with parameters. Links without any are checked by `typedRoutes`. */
export const postHref = (postId: string) =>
  `/posts/${encodeURIComponent(postId)}` as Route;

export const editPostHref = (postId: string) =>
  `/edit-post/${encodeURIComponent(postId)}` as Route;

export const userHref = (userId: string) =>
  `/users/${encodeURIComponent(userId)}` as Route;

export const loginHref = (returnTo: string) =>
  `/login?${new URLSearchParams({ redirect: returnTo })}` as Route;

export const locationsHref = (point: Coordinates, radiusKm: number) =>
  `/locations?${new URLSearchParams({
    latitude: String(point.latitude),
    longitude: String(point.longitude),
    radius: String(radiusKm),
  })}` as Route;

const ANY_ORIGIN = "https://linkup.invalid";

/**
 * The address if it stays inside the app, otherwise undefined. `//evil.com`
 * and `/\evil.com` also start with a slash, so let the URL parser decide.
 */
export function internalHref(href: string | undefined): Route | undefined {
  if (!href?.startsWith("/") || !URL.canParse(href, ANY_ORIGIN)) return;
  const { origin, pathname, search, hash } = new URL(href, ANY_ORIGIN);
  if (origin !== ANY_ORIGIN || pathname.startsWith("//")) return;
  return `${pathname}${search}${hash}` as Route;
}
