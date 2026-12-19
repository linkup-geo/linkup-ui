"use client";

import { Alert, Typography } from "@mui/material";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { useEffect } from "react";

import { confirmEmail } from "@/api/auth";
import { queryKeys } from "@/api/queryKeys";
import AuthCard from "@/components/auth/AuthCard";
import { useAuth } from "@/contexts/AuthProvider";
import { replaceSearch, useSearch } from "@/hooks/useSearch";
import { emailLinkSearchSchema } from "@/schemas/searchSchemas";
import { extractApiErrorMessage } from "@/utils/extractErrorMessage";

const REDIRECT_DELAY_MS = 2000;

export default function ConfirmEmailPage() {
  const { verificationToken } = useSearch(emailLinkSearchSchema);
  const router = useRouter();
  const queryClient = useQueryClient();
  const { isLoggedIn } = useAuth();

  const { mutate, isPending, isSuccess, isError, error } = useMutation({
    mutationFn: confirmEmail,
    onSuccess: () => {
      if (isLoggedIn) queryClient.invalidateQueries({ queryKey: queryKeys.me });
      setTimeout(
        () => router.replace(isLoggedIn ? "/profile" : "/login"),
        REDIRECT_DELAY_MS,
      );
    },
  });

  useEffect(() => {
    if (!verificationToken) return;
    mutate(verificationToken);
    // Keep the one-time token out of the history.
    replaceSearch({ verificationToken: undefined });
  }, [verificationToken, mutate]);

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
