// zod/mini: these load on every page, and the full build is far larger.
import * as z from "zod/mini";

/** `?sort=` on the feed pages; anything unknown falls back to "recent". */
const sortSearch = z.catch(
  z._default(z.enum(["recent", "top", "following"]), "recent"),
  "recent",
);

const optionalNumber = z.catch(z.optional(z.coerce.number()), undefined);
const optionalString = z.catch(z.optional(z.string()), undefined);

export const feedSearchSchema = z.object({ sort: sortSearch });

export const locationsSearchSchema = z.object({
  sort: sortSearch,
  latitude: optionalNumber,
  longitude: optionalNumber,
  radius: optionalNumber,
});

export const userSearchSchema = z.object({
  query: z.catch(z._default(z.string(), ""), ""),
});

export const loginSearchSchema = z.object({ redirect: optionalString });

/** Links from our emails carry a one-time token. */
export const emailLinkSearchSchema = z.object({
  verificationToken: optionalString,
});
