import { createFileRoute, redirect } from "@tanstack/react-router";

export const Route = createFileRoute("/_protected")({
  beforeLoad: async ({ context, location }) => {
    if (!context.auth.isLoggedIn()) await context.auth.sessionChecked();
    if (!context.auth.isLoggedIn()) {
      throw redirect({ to: "/login", search: { redirect: location.href } });
    }
  },
});
