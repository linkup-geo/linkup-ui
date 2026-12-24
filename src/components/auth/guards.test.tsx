import { render, screen, waitFor } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";

import { restoreSession } from "@/api/session";
import { getAccessToken } from "@/api/token";
import { useAuth } from "@/contexts/AuthProvider";

import GuestOnly from "./GuestOnly";
import RequireLogin from "./RequireLogin";

const router = vi.hoisted(() => ({ replace: vi.fn() }));
vi.mock("next/navigation", () => ({ useRouter: () => router }));
vi.mock("@/contexts/AuthProvider", () => ({ useAuth: vi.fn() }));
vi.mock("@/api/session", () => ({ restoreSession: vi.fn() }));
vi.mock("@/api/token", () => ({ getAccessToken: vi.fn() }));

const setLoggedIn = (isLoggedIn: boolean) =>
  vi
    .mocked(useAuth)
    .mockReturnValue({ isLoggedIn } as ReturnType<typeof useAuth>);

beforeEach(() => {
  vi.resetAllMocks();
  window.history.replaceState(null, "", "/create-post?draft=1");
});

describe("RequireLogin", () => {
  it("sends a visitor to login, remembering where they were going", async () => {
    setLoggedIn(false);
    vi.mocked(restoreSession).mockResolvedValue(null);
    render(<RequireLogin>secret</RequireLogin>);

    await waitFor(() =>
      expect(router.replace).toHaveBeenCalledWith(
        "/login?redirect=%2Fcreate-post%3Fdraft%3D1",
      ),
    );
    expect(screen.queryByText("secret")).toBeNull();
  });

  it("waits for a session that is still being restored", async () => {
    setLoggedIn(false);
    vi.mocked(restoreSession).mockResolvedValue("token");
    vi.mocked(getAccessToken).mockReturnValue("token");
    render(<RequireLogin>secret</RequireLogin>);

    await new Promise((resolve) => setTimeout(resolve));
    expect(router.replace).not.toHaveBeenCalled();
  });

  it("shows the page to a logged-in user", () => {
    setLoggedIn(true);
    render(<RequireLogin>secret</RequireLogin>);
    expect(screen.queryByText("secret")).not.toBeNull();
    expect(router.replace).not.toHaveBeenCalled();
  });
});

describe("GuestOnly", () => {
  it("sends a logged-in user on", () => {
    setLoggedIn(true);
    render(<GuestOnly destination="/profile">form</GuestOnly>);
    expect(router.replace).toHaveBeenCalledWith("/profile");
    expect(screen.queryByText("form")).toBeNull();
  });

  it("shows the page to a visitor", () => {
    setLoggedIn(false);
    render(<GuestOnly destination="/profile">form</GuestOnly>);
    expect(screen.queryByText("form")).not.toBeNull();
    expect(router.replace).not.toHaveBeenCalled();
  });
});
