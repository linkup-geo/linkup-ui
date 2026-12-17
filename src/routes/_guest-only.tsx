import { createFileRoute, redirect } from "@tanstack/react-router";

import { ROUTES } from "@/constants/routes";

export const Route = createFileRoute("/_guest-only")({
  beforeLoad: ({ context }) => {
    const { checkedAuth, token } = context.auth;

    if (token && checkedAuth) {
      throw redirect({ to: ROUTES.PROFILE });
    }
  },
});
