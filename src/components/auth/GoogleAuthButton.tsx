import GoogleIcon from "@mui/icons-material/Google";
import { Button } from "@mui/material";

import { googleLoginUrl } from "@/api/auth";

export default function GoogleAuthButton() {
  return (
    <Button
      href={googleLoginUrl()}
      fullWidth
      variant="outlined"
      startIcon={<GoogleIcon />}
      size="large"
      color="inherit"
      sx={{ borderColor: "divider" }}
    >
      Continue with Google
    </Button>
  );
}
