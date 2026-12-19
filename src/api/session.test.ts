import { beforeEach, describe, expect, it, vi } from "vitest";

import { onSessionEnd, refreshSession } from "./session";

const fetchMock = vi.fn<typeof fetch>();
vi.stubGlobal("fetch", fetchMock);

const answer = (status: number) => new Response(null, { status });

beforeEach(() => {
  fetchMock.mockReset();
  localStorage.clear();
});

describe("refreshSession", () => {
  it("shares one request between concurrent callers", async () => {
    fetchMock.mockResolvedValue(answer(204));
    const now = Date.now();
    expect(
      await Promise.all([refreshSession(now), refreshSession(now)]),
    ).toEqual([true, true]);
    expect(fetchMock).toHaveBeenCalledTimes(1);
  });

  it("does nothing when a tab has refreshed since the request was sent", async () => {
    fetchMock.mockResolvedValue(answer(204));
    const sentAt = Date.now();
    await refreshSession(sentAt);
    expect(await refreshSession(sentAt)).toBe(true);
    expect(fetchMock).toHaveBeenCalledTimes(1);
  });

  it("asks again when the connection dropped", async () => {
    fetchMock
      .mockRejectedValueOnce(new TypeError("Failed to fetch"))
      .mockResolvedValueOnce(answer(204));
    expect(await refreshSession(Date.now())).toBe(true);
  });

  it("ends the session when the API refuses", async () => {
    const onEnd = vi.fn();
    const stop = onSessionEnd(onEnd);
    fetchMock.mockResolvedValue(answer(401));
    expect(await refreshSession(Date.now())).toBe(false);
    expect(onEnd).toHaveBeenCalledTimes(1);
    stop();
  });

  it.each([429, 502])("keeps the session on a %i", async (status) => {
    const onEnd = vi.fn();
    const stop = onSessionEnd(onEnd);
    fetchMock.mockResolvedValue(answer(status));
    await expect(refreshSession(Date.now())).rejects.toThrow();
    expect(onEnd).not.toHaveBeenCalled();
    stop();
  });
});
