import { Alert } from "@mui/material";

import { RouterButton } from "@/components/common/RouterLinks";

export default function EmailVerificationCall() {
  return (
    <Alert
      severity="warning"
      sx={{ mb: 2, alignItems: "center" }}
      action={
        <RouterButton to="/verify-email" color="inherit" size="small">
          Verify
        </RouterButton>
      }
    >
      Verify your email to use every feature of LinkUp.
    </Alert>
  );
}
