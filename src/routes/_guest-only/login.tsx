import { Alert, Divider } from "@mui/material";
import { useMutation } from "@tanstack/react-query";
import { createFileRoute, useRouter } from "@tanstack/react-router";
import { z } from "zod";

import { login } from "@/api/auth";
import AuthCard from "@/components/auth/AuthCard";
import AuthPrompt from "@/components/auth/AuthPrompt";
import GoogleAuthButton from "@/components/auth/GoogleAuthButton";
import LoginForm from "@/components/auth/LoginForm";
import { useAuth } from "@/contexts/AuthProvider";
import { extractApiErrorMessage } from "@/utils/extractErrorMessage";

export const Route = createFileRoute("/_guest-only/login")({
  validateSearch: z.object({
    redirect: z.string().optional().catch(undefined),
  }),
  head: () => ({ meta: [{ title: "Log in · LinkUp" }] }),
  component: LoginPage,
});

function LoginPage() {
  const { redirect } = Route.useSearch();
  const router = useRouter();
  const { logIn } = useAuth();

  const { mutate, isPending, isError, error } = useMutation({
    mutationFn: login,
    onSuccess: (accessToken) => {
      logIn(accessToken);
      // Only follow redirects within the app.
      if (redirect?.startsWith("/")) router.history.push(redirect);
      else router.navigate({ to: "/profile" });
    },
  });

  return (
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
        to="/register"
      />
      <AuthPrompt linkText="Forgot your password?" to="/forgot-password" />
    </AuthCard>
  );
}
