import { createFileRoute, redirect } from "@tanstack/react-router";

export const Route = createFileRoute("/_guest-only")({
  beforeLoad: ({ context }) => {
    if (context.auth.isLoggedIn()) {
      throw redirect({ to: "/profile" });
    }
  },
});
