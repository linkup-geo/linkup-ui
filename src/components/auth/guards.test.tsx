import { render, screen } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";

import { useAuth } from "@/contexts/AuthProvider";

import GuestOnly from "./GuestOnly";
import RequireLogin from "./RequireLogin";

const router = vi.hoisted(() => ({ replace: vi.fn() }));
vi.mock("next/navigation", () => ({ useRouter: () => router }));
vi.mock("@/contexts/AuthProvider", () => ({ useAuth: vi.fn() }));

const setLoggedIn = (isLoggedIn: boolean) =>
  vi
    .mocked(useAuth)
    .mockReturnValue({ isLoggedIn } as ReturnType<typeof useAuth>);

beforeEach(() => {
  vi.resetAllMocks();
  window.history.replaceState(null, "", "/create-post?draft=1");
});

describe("RequireLogin", () => {
  it("sends a visitor to login, remembering where they were going", () => {
    setLoggedIn(false);
    render(<RequireLogin>secret</RequireLogin>);

    expect(router.replace).toHaveBeenCalledWith(
      "/login?redirect=%2Fcreate-post%3Fdraft%3D1",
    );
    expect(screen.queryByText("secret")).toBeNull();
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
