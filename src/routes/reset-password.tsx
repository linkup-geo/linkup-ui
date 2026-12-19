import { zodResolver } from "@hookform/resolvers/zod";
import { Alert, Box, Button } from "@mui/material";
import { useMutation } from "@tanstack/react-query";
import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";

import { resetPassword } from "@/api/auth";
import AuthCard from "@/components/auth/AuthCard";
import PasswordField from "@/components/auth/PasswordInput";
import {
  resetPasswordSchema,
  type ResetPasswordSchemaType,
} from "@/schemas/authSchemas";
import { extractApiErrorMessage } from "@/utils/extractErrorMessage";

export const Route = createFileRoute("/reset-password")({
  validateSearch: z.object({
    verificationToken: z.string().optional().catch(undefined),
  }),
  head: () => ({ meta: [{ title: "Reset password · LinkUp" }] }),
  component: ResetPasswordPage,
});

const REDIRECT_DELAY_MS = 2000;

function ResetPasswordPage() {
  const { verificationToken } = Route.useSearch();
  const navigate = useNavigate();
  // Read the one-time token once; it is removed from the URL below.
  const [token] = useState(verificationToken);
  const [showPassword, setShowPassword] = useState(false);

  const { mutate, isPending, isSuccess, isError, error } = useMutation({
    mutationFn: (newPassword: string) => resetPassword(token!, newPassword),
    onSuccess: () => {
      setTimeout(
        () => navigate({ to: "/login", replace: true }),
        REDIRECT_DELAY_MS,
      );
    },
  });

  const { handleSubmit, control, formState } = useForm<ResetPasswordSchemaType>(
    {
      resolver: zodResolver(resetPasswordSchema),
      defaultValues: { password: "", confirmPassword: "" },
    },
  );

  const onSubmit = ({ password }: ResetPasswordSchemaType) => {
    mutate(password);
    navigate({ to: "/reset-password", search: {}, replace: true });
  };

  return (
    <AuthCard title="Reset password">
      {!token && (
        <Alert severity="error">
          The reset link is incomplete. Please open the link from your email
          again.
        </Alert>
      )}
      {isSuccess && (
        <Alert severity="success">
          Your password is reset. You can log in now!
        </Alert>
      )}
      {isError && (
        <Alert severity="error">
          {extractApiErrorMessage(
            error,
            "Failed to reset the password. Please try again later.",
          )}
        </Alert>
      )}

      <Box component="form" onSubmit={handleSubmit(onSubmit)} noValidate>
        <PasswordField
          name="password"
          control={control}
          label="New password"
          error={formState.errors.password}
          showPassword={showPassword}
          setShowPassword={setShowPassword}
        />
        <PasswordField
          name="confirmPassword"
          control={control}
          label="Confirm password"
          error={formState.errors.confirmPassword}
          showPassword={showPassword}
          setShowPassword={setShowPassword}
        />
        <Button
          type="submit"
          fullWidth
          variant="contained"
          size="large"
          loading={isPending}
          disabled={!token || isSuccess}
          sx={{ mt: 2 }}
        >
          Reset password
        </Button>
      </Box>
    </AuthCard>
  );
}
