import { Alert, Typography } from "@mui/material";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useEffect } from "react";
import { z } from "zod";

import { confirmEmail } from "@/api/auth";
import { queryKeys } from "@/api/queryKeys";
import AuthCard from "@/components/auth/AuthCard";
import { useAuth } from "@/contexts/AuthProvider";
import { extractApiErrorMessage } from "@/utils/extractErrorMessage";

export const Route = createFileRoute("/confirm-email")({
  validateSearch: z.object({
    verificationToken: z.string().optional().catch(undefined),
  }),
  head: () => ({ meta: [{ title: "Confirm email · LinkUp" }] }),
  component: ConfirmEmailPage,
});

const REDIRECT_DELAY_MS = 2000;

function ConfirmEmailPage() {
  const { verificationToken } = Route.useSearch();
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const { isLoggedIn } = useAuth();

  const { mutate, isPending, isSuccess, isError, error } = useMutation({
    mutationFn: confirmEmail,
    onSuccess: () => {
      if (isLoggedIn) queryClient.invalidateQueries({ queryKey: queryKeys.me });
      setTimeout(
        () =>
          navigate({ to: isLoggedIn ? "/profile" : "/login", replace: true }),
        REDIRECT_DELAY_MS,
      );
    },
  });

  useEffect(() => {
    if (!verificationToken) return;
    mutate(verificationToken);
    // Keep the one-time token out of the history.
    navigate({ to: "/confirm-email", search: {}, replace: true });
  }, [verificationToken, mutate, navigate]);

  return (
    <AuthCard title="Email confirmation">
      {isPending && (
        <Typography align="center" sx={{ color: "text.secondary" }}>
          Verifying…
        </Typography>
      )}
      {isSuccess && (
        <Alert severity="success">
          {isLoggedIn
            ? "Your email is verified!"
            : "Your email is verified. You can log in now!"}
        </Alert>
      )}
      {isError && (
        <Alert severity="error">
          {extractApiErrorMessage(
            error,
            "Failed to confirm your email. Please try again later.",
          )}
        </Alert>
      )}
      {!verificationToken && !isPending && !isSuccess && !isError && (
        <Alert severity="error">
          The verification link is incomplete. Please open the link from your
          email again.
        </Alert>
      )}
    </AuthCard>
  );
}
