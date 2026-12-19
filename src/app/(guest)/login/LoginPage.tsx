"use client";

import { Alert, Divider } from "@mui/material";
import { useMutation } from "@tanstack/react-query";

import { login } from "@/api/auth";
import AuthCard from "@/components/auth/AuthCard";
import AuthPrompt from "@/components/auth/AuthPrompt";
import GoogleAuthButton from "@/components/auth/GoogleAuthButton";
import GuestOnly from "@/components/auth/GuestOnly";
import LoginForm from "@/components/auth/LoginForm";
import { useAuth } from "@/contexts/AuthProvider";
import { useSearch } from "@/hooks/useSearch";
import { loginSearchSchema } from "@/schemas/searchSchemas";
import { extractApiErrorMessage } from "@/utils/extractErrorMessage";
import { internalHref } from "@/utils/links";

export default function LoginPage() {
  const { redirect } = useSearch(loginSearchSchema);
  const { logIn } = useAuth();

  const { mutate, isPending, isError, error } = useMutation({
    mutationFn: login,
    onSuccess: logIn,
  });

  return (
    <GuestOnly destination={internalHref(redirect) ?? "/profile"}>
      <AuthCard title="Log in">
        {isError && (
          <Alert severity="error">
            {extractApiErrorMessage(error, "Failed to log in")}
          </Alert>
        )}
        <GoogleAuthButton />
        <Divider>or</Divider>
        <LoginForm onSubmit={mutate} isPending={isPending} />
        <AuthPrompt
          text="Don't have an account?"
          linkText="Register"
          href="/register"
        />
        <AuthPrompt linkText="Forgot your password?" href="/forgot-password" />
      </AuthCard>
    </GuestOnly>
  );
}
