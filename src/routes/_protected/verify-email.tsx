import { Alert, Button, Typography } from "@mui/material";
import { useMutation } from "@tanstack/react-query";
import { createFileRoute, Navigate } from "@tanstack/react-router";

import { resendVerification } from "@/api/auth";
import AuthCard from "@/components/auth/AuthCard";
import { useAuth } from "@/contexts/AuthProvider";
import { useResendTimer } from "@/hooks/useResendTimer";
import { extractApiErrorMessage } from "@/utils/extractErrorMessage";

export const Route = createFileRoute("/_protected/verify-email")({
  head: () => ({ meta: [{ title: "Verify your email · LinkUp" }] }),
  component: VerifyEmailPage,
});

function VerifyEmailPage() {
  const { user } = useAuth();
  const { secondsLeft, canResend, startResendTimer } = useResendTimer();

  const { mutate, isPending, isSuccess, isError, error } = useMutation({
    mutationFn: resendVerification,
    onSuccess: startResendTimer,
  });

  if (user?.isVerified) return <Navigate to="/profile" replace />;

  return (
    <AuthCard title="Verify your email">
      {isSuccess && (
        <Alert severity="success">We've sent the email again.</Alert>
      )}
      {isError && (
        <Alert severity="error">
          {extractApiErrorMessage(
            error,
            "Failed to resend the email. Please try again later.",
          )}
        </Alert>
      )}
      <Typography align="center" sx={{ color: "text.secondary" }}>
        We've sent a confirmation link to{" "}
        <strong>{user?.email ?? "your email"}</strong>. Open it to verify your
        account.
      </Typography>
      <Button
        variant="contained"
        fullWidth
        loading={isPending}
        disabled={!canResend}
        onClick={() => mutate()}
        sx={{ mt: 1 }}
      >
        {canResend ? "Resend email" : `Resend email in ${secondsLeft}s`}
      </Button>
    </AuthCard>
  );
}
