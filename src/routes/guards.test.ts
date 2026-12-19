import { QueryClient } from "@tanstack/react-query";
import { createMemoryHistory, createRouter } from "@tanstack/react-router";
import { describe, expect, it } from "vitest";

import { routeTree } from "@/routeTree.gen";

async function landOn(path: string, isLoggedIn: boolean) {
  const router = createRouter({
    routeTree,
    history: createMemoryHistory({ initialEntries: [path] }),
    context: {
      queryClient: new QueryClient(),
      auth: { isLoggedIn: () => isLoggedIn, sessionChecked: async () => {} },
    },
  });
  await router.load();
  return router.state.location;
}

describe("route guards", () => {
  it("sends a visitor to login, remembering where they were going", async () => {
    const location = await landOn("/create-post", false);
    expect(location.pathname).toBe("/login");
    expect(location.search).toEqual({ redirect: "/create-post" });
  });

  it("lets a logged-in user into protected pages", async () => {
    expect((await landOn("/create-post", true)).pathname).toBe("/create-post");
  });

  it("sends a logged-in user away from guest-only pages", async () => {
    expect((await landOn("/login", true)).pathname).toBe("/profile");
  });

  it("lets a visitor open guest-only pages", async () => {
    expect((await landOn("/register", false)).pathname).toBe("/register");
  });
});
