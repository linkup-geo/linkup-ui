import { useSearchParams } from "next/navigation";
import { useMemo } from "react";
import type * as z from "zod/mini";

/** The URL's search params, validated by a schema with defaults. */
export function useSearch<Schema extends z.ZodMiniType>(
  schema: Schema,
): z.infer<Schema> {
  const params = useSearchParams();
  return useMemo(
    () => schema.parse(Object.fromEntries(params)),
    [schema, params],
  );
}

/**
 * Changes some search params in place: no new history entry, no scrolling and
 * no request to the server. An undefined value removes the param.
 */
export function replaceSearch(
  changes: Record<string, string | number | undefined>,
) {
  const url = new URL(window.location.href);
  for (const [name, value] of Object.entries(changes)) {
    if (value === undefined) url.searchParams.delete(name);
    else url.searchParams.set(name, String(value));
  }
  window.history.replaceState(null, "", url);
}
