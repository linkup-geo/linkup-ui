import { AxiosError } from "axios";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

const post = vi.hoisted(() => vi.fn());
vi.mock("axios", async (importOriginal) => {
  const axios = await importOriginal<typeof import("axios")>();
  return {
    ...axios,
    default: { ...axios.default, create: () => ({ post }) },
  };
});

const { refreshAccessToken } = await import("./refresh");

const unauthorized = () =>
  Object.assign(new AxiosError("Unauthorized"), { response: { status: 401 } });

describe("refreshAccessToken", () => {
  beforeEach(() => vi.useFakeTimers());
  afterEach(() => {
    vi.useRealTimers();
    post.mockReset();
  });

  it("shares one request between concurrent callers", async () => {
    post.mockResolvedValueOnce({ data: "token-1" });
    const results = await Promise.all([
      refreshAccessToken(),
      refreshAccessToken(),
      refreshAccessToken(),
    ]);
    expect(results).toEqual(["token-1", "token-1", "token-1"]);
    expect(post).toHaveBeenCalledTimes(1);
  });

  it("starts a new request once the previous one settled", async () => {
    post
      .mockResolvedValueOnce({ data: "token-1" })
      .mockResolvedValueOnce({ data: "token-2" });
    expect(await refreshAccessToken()).toBe("token-1");
    expect(await refreshAccessToken()).toBe("token-2");
  });

  it("retries a 401 once, for a cookie another tab just rotated", async () => {
    post
      .mockRejectedValueOnce(unauthorized())
      .mockResolvedValueOnce({ data: "token-1" });
    const result = refreshAccessToken();
    await vi.runAllTimersAsync();
    expect(await result).toBe("token-1");
    expect(post).toHaveBeenCalledTimes(2);
  });

  it("returns null when the visitor isn't logged in", async () => {
    post.mockRejectedValue(unauthorized());
    const result = refreshAccessToken();
    await vi.runAllTimersAsync();
    expect(await result).toBeNull();
  });
});
