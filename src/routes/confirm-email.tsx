import CheckIcon from "@mui/icons-material/Check";
import { Alert, Box, Card, CardContent, Typography } from "@mui/material";
import { useMutation } from "@tanstack/react-query";
import {
  createFileRoute,
  useNavigate,
  useSearch,
} from "@tanstack/react-router";
import { useEffect } from "react";

import { confirmEmail, refreshToken } from "@/api/auth";
import Header from "@/components/auth/Header";
import { useAuth } from "@/contexts/AuthProvider";
import { extractApiErrorMessage } from "@/utils/extractErrorMessage";

export const Route = createFileRoute("/confirm-email")({
  validateSearch: (
    search: Record<string, unknown>,
  ): { verificationToken?: string } => {
    return {
      verificationToken: search.verificationToken as string | undefined,
    };
  },
  component: ConfirmEmailPage,
});

function ConfirmEmailPage() {
  const { verificationToken } = useSearch({ from: "/confirm-email" });
  const navigate = useNavigate();
  const { token, setToken } = useAuth();

  const { mutate, isPending, isSuccess, isError, error } = useMutation({
    mutationFn: confirmEmail,
    onSuccess: async () => {
      if (token) {
        const { success, data: accessToken } = await refreshToken();
        if (success && accessToken) setToken(accessToken);
        setTimeout(() => navigate({ to: "/profile", replace: true }), 2000);
      } else {
        setTimeout(() => navigate({ to: "/login", replace: true }), 2000);
      }
    },
    onError: (error: any) => {
      console.log(error);
    },
  });

  useEffect(() => {
    if (!verificationToken) return;
    mutate(verificationToken);

    const cleanUrl = () => {
      if (window.history.replaceState) {
        const newUrl = new URL(window.location.href);
        newUrl.searchParams.delete("verificationToken");
        window.history.replaceState({}, document.title, newUrl.pathname);
      }
    };

    cleanUrl();
  }, [verificationToken]);

  return (
    <Box
      sx={{
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        gap: 1,
      }}
    >
      <Header />
      <Box
        sx={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          flexGrow: 1,
          px: 2,
        }}
      >
        <Card sx={{ maxWidth: 400, width: "100%", p: 2 }}>
          <CardContent
            sx={{ display: "flex", flexDirection: "column", gap: 2 }}
          >
            <Typography variant="h4" align="center" gutterBottom>
              Email Confirmation
            </Typography>

            {!verificationToken && !isError && !isSuccess && !isPending && (
              <Alert severity="error">
                Verification token is missing. Please check your email for the
                correct link.
              </Alert>
            )}

            {isSuccess && (
              <Alert icon={<CheckIcon fontSize="inherit" />} severity="success">
                {token
                  ? "Your email is successfully verified!"
                  : "Your email is successfully verified. You can login now!"}
              </Alert>
            )}

            {isError && (
              <Alert severity="error">
                {extractApiErrorMessage(
                  error,
                  "Failed to confirm your email. Try later",
                )}
              </Alert>
            )}

            {isPending && (
              <Typography
                align="center"
                sx={{
                  color: "text.secondary",
                }}
              >
                Verifying...
              </Typography>
            )}
          </CardContent>
        </Card>
      </Box>
    </Box>
  );
}
