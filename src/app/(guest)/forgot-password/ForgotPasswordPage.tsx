"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { Alert, Box, TextField } from "@mui/material";
import { useMutation } from "@tanstack/react-query";
import { Controller, useForm } from "react-hook-form";

import { forgotPassword } from "@/api/auth";
import AuthCard from "@/components/auth/AuthCard";
import AuthPrompt from "@/components/auth/AuthPrompt";
import GuestOnly from "@/components/auth/GuestOnly";
import SubmitButton from "@/components/common/SubmitButton";
import {
  forgotPasswordSchema,
  type ForgotPasswordSchemaType,
} from "@/schemas/authSchemas";
import { extractApiErrorMessage } from "@/utils/extractErrorMessage";

export default function ForgotPasswordPage() {
  const { handleSubmit, control } = useForm<ForgotPasswordSchemaType>({
    resolver: zodResolver(forgotPasswordSchema),
    defaultValues: { email: "" },
  });

  const { mutate, isPending, isSuccess, isError, error } = useMutation({
    mutationFn: forgotPassword,
  });

  return (
    <GuestOnly destination="/profile">
      <AuthCard title="Forgot password">
        {isSuccess && (
          <Alert severity="success">
            If an account uses this email, we've sent it a reset link.
          </Alert>
        )}
        {isError && (
          <Alert severity="error">
            {extractApiErrorMessage(
              error,
              "Failed to send the email. Please try again later.",
            )}
          </Alert>
        )}
        <Box
          component="form"
          method="post"
          onSubmit={handleSubmit(({ email }) => mutate(email))}
          noValidate
        >
          <Controller
            name="email"
            control={control}
            render={({ field, fieldState: { error } }) => (
              <TextField
                {...field}
                type="email"
                label="Email"
                autoComplete="email"
                fullWidth
                margin="normal"
                error={!!error}
                helperText={error?.message}
              />
            )}
          />
          <SubmitButton
            fullWidth
            size="large"
            loading={isPending}
            sx={{ mt: 2 }}
          >
            Send reset link
          </SubmitButton>
        </Box>
        <AuthPrompt
          text="Don't have an account?"
          linkText="Register"
          href="/register"
        />
      </AuthCard>
    </GuestOnly>
  );
}
