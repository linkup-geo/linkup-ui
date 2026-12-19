import { beforeEach, describe, expect, it, vi } from "vitest";

import { onSessionEnd, refreshSession } from "./session";

const fetchMock = vi.fn<typeof fetch>();
vi.stubGlobal("fetch", fetchMock);

const setSession = (value: string) => {
  document.cookie = `linkup_session=${value}`;
};

const answer = (status: number) => new Response(null, { status });

beforeEach(() => {
  fetchMock.mockReset();
  setSession("1");
});

describe("refreshSession", () => {
  it("shares one request between concurrent callers", async () => {
    fetchMock.mockResolvedValue(answer(204));
    expect(
      await Promise.all([refreshSession("1"), refreshSession("1")]),
    ).toEqual([true, true]);
    expect(fetchMock).toHaveBeenCalledTimes(1);
  });

  it("does nothing when a tab has refreshed since the request was sent", async () => {
    setSession("2");
    expect(await refreshSession("1")).toBe(true);
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it("asks again when the connection dropped", async () => {
    fetchMock
      .mockRejectedValueOnce(new TypeError("Failed to fetch"))
      .mockResolvedValueOnce(answer(204));
    expect(await refreshSession("1")).toBe(true);
  });

  it("ends the session when the API refuses", async () => {
    const onEnd = vi.fn();
    const stop = onSessionEnd(onEnd);
    fetchMock.mockResolvedValue(answer(401));
    expect(await refreshSession("1")).toBe(false);
    expect(onEnd).toHaveBeenCalledTimes(1);
    stop();
  });

  it.each([429, 502])("keeps the session on a %i", async (status) => {
    const onEnd = vi.fn();
    const stop = onSessionEnd(onEnd);
    fetchMock.mockResolvedValue(answer(status));
    await expect(refreshSession("1")).rejects.toThrow();
    expect(onEnd).not.toHaveBeenCalled();
    stop();
  });
});
