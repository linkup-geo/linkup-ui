import { Alert, Divider } from "@mui/material";
import { useMutation } from "@tanstack/react-query";
import { createFileRoute, useNavigate } from "@tanstack/react-router";

import { register } from "@/api/auth";
import AuthCard from "@/components/auth/AuthCard";
import AuthPrompt from "@/components/auth/AuthPrompt";
import GoogleAuthButton from "@/components/auth/GoogleAuthButton";
import RegisterForm from "@/components/auth/RegisterForm";
import { useAuth } from "@/contexts/AuthProvider";
import { extractApiErrorMessage } from "@/utils/extractErrorMessage";

export const Route = createFileRoute("/_guest-only/register")({
  head: () => ({ meta: [{ title: "Create an account · LinkUp" }] }),
  component: RegisterPage,
});

function RegisterPage() {
  const navigate = useNavigate();
  const { logIn } = useAuth();

  const { mutate, isPending, isError, error } = useMutation({
    mutationFn: register,
    onSuccess: (accessToken) => {
      logIn(accessToken);
      navigate({ to: "/verify-email" });
    },
  });

  return (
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
        to="/login"
      />
    </AuthCard>
  );
}
