import { isAxiosError } from "axios";

import { PhotoUploadError } from "@/api/photos";
import type { ProblemDetails } from "@/types/api";

/** Whether the API says that the requested thing doesn't exist. */
export const isMissing = (error: unknown) =>
  isAxiosError(error) && error.response?.status === 404;

/**
 * A message to show for a failed request. Validation errors list each field's
 * messages; other API errors use their ProblemDetails title.
 */
export function extractApiErrorMessage(
  error: unknown,
  fallback = "Something went wrong",
): string {
  if (error instanceof PhotoUploadError) return error.message;
  if (!isAxiosError(error)) return fallback;

  const body: unknown = error.response?.data;
  if (typeof body === "string" && body) return body;
  if (!body || typeof body !== "object") return fallback;

  const problem = body as ProblemDetails;
  const fieldMessages = Object.values(problem.errors ?? {}).flat();
  if (fieldMessages.length > 0) return fieldMessages.join(" ");
  return problem.title || fallback;
}
