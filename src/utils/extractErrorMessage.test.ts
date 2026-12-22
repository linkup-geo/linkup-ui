import { AxiosError, AxiosHeaders } from "axios";
import { describe, expect, it } from "vitest";

import { extractApiErrorMessage } from "./extractErrorMessage";

const apiError = (data: unknown) =>
  new AxiosError("Request failed", "ERR_BAD_REQUEST", undefined, undefined, {
    data,
    status: 400,
    statusText: "Bad Request",
    headers: {},
    config: { headers: new AxiosHeaders() },
  });

describe("extractApiErrorMessage", () => {
  it("joins every field message of a validation error", () => {
    const error = apiError({
      title: "One or more validation errors occurred.",
      errors: {
        Email: ["Email is required."],
        Password: ["Too short.", "Needs a digit."],
      },
    });
    expect(extractApiErrorMessage(error)).toBe(
      "Email is required. Too short. Needs a digit.",
    );
  });

  it("uses the title when there are no field errors", () => {
    expect(extractApiErrorMessage(apiError({ title: "Post not found" }))).toBe(
      "Post not found",
    );
  });

  it("uses a plain-text body as is", () => {
    expect(extractApiErrorMessage(apiError("Too many requests"))).toBe(
      "Too many requests",
    );
  });

  it("falls back for empty bodies and non-API errors", () => {
    expect(extractApiErrorMessage(apiError(""), "Oops")).toBe("Oops");
    expect(extractApiErrorMessage(apiError({}), "Oops")).toBe("Oops");
    expect(extractApiErrorMessage(new Error("boom"), "Oops")).toBe("Oops");
  });
});
