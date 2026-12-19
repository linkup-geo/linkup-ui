import { describe, expect, it } from "vitest";

import { internalHref, loginHref } from "./links";

describe("internalHref", () => {
  it.each(["/", "/posts/1", "/locations?latitude=1&radius=5#map"])(
    "keeps %s",
    (href) => expect(internalHref(href)).toBe(href),
  );

  it.each([
    undefined,
    "",
    "posts/1",
    "https://evil.example",
    "//evil.example",
    "/\\evil.example",
    "/\t/evil.example",
    "/.//evil.example",
    "javascript:alert(1)",
  ])("refuses %s", (href) => expect(internalHref(href)).toBeUndefined());

  it("reads back what loginHref wrote", () => {
    const { searchParams } = new URL(
      loginHref("/search?query=a b&c"),
      "https://linkup.test",
    );
    expect(internalHref(searchParams.get("redirect")!)).toBe(
      "/search?query=a%20b&c",
    );
  });
});
