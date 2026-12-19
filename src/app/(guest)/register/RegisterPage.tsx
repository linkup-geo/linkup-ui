"use client";

import { Alert, Divider } from "@mui/material";
import { useMutation } from "@tanstack/react-query";

import { register } from "@/api/auth";
import AuthCard from "@/components/auth/AuthCard";
import AuthPrompt from "@/components/auth/AuthPrompt";
import GoogleAuthButton from "@/components/auth/GoogleAuthButton";
import GuestOnly from "@/components/auth/GuestOnly";
import RegisterForm from "@/components/auth/RegisterForm";
import { useAuth } from "@/contexts/AuthProvider";
import { extractApiErrorMessage } from "@/utils/extractErrorMessage";

export default function RegisterPage() {
  const { logIn } = useAuth();

  const { mutate, isPending, isError, error } = useMutation({
    mutationFn: register,
    onSuccess: logIn,
  });

  return (
    // Someone with a verified email is sent on to their profile from there.
    <GuestOnly destination="/verify-email">
      <AuthCard title="Create an account">
        {isError && (
          <Alert severity="error">
            {extractApiErrorMessage(error, "Failed to create an account")}
          </Alert>
        )}
        <GoogleAuthButton />
        <Divider>or</Divider>
        <RegisterForm
          onSubmit={({ email, displayName, password }) =>
            mutate({ email, displayName, password })
          }
          isPending={isPending}
        />
        <AuthPrompt
          text="Already have an account?"
          linkText="Log in"
          href="/login"
        />
      </AuthCard>
    </GuestOnly>
  );
}
