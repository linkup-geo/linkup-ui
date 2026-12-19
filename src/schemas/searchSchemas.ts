import { z } from "zod";

/** `?sort=` on the feed pages; anything unknown falls back to "recent". */
export const sortSearch = z
  .enum(["recent", "top", "following"])
  .default("recent")
  .catch("recent");

const optionalNumber = z.coerce.number().optional().catch(undefined);

export const feedSearchSchema = z.object({ sort: sortSearch });

export const locationsSearchSchema = z.object({
  sort: sortSearch,
  latitude: optionalNumber,
  longitude: optionalNumber,
  radius: optionalNumber,
});

export const userSearchSchema = z.object({
  query: z.string().default("").catch(""),
});
