import { Alert } from "@mui/material";

import { RouterButton } from "@/components/common/RouterLinks";

export default function EmailVerificationCall() {
  return (
    <Alert
      severity="warning"
      sx={{
        mt: { xs: 2, sm: 0 },
        mb: 2,
        mx: { xs: 2, sm: 0 },
        alignItems: "center",
      }}
      action={
        <RouterButton href="/verify-email" color="inherit" size="small">
          Verify
        </RouterButton>
      }
    >
      Verify your email to use every feature of LinkUp.
    </Alert>
  );
}
