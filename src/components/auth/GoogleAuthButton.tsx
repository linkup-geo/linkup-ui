import GoogleIcon from "@mui/icons-material/Google";
import { Button } from "@mui/material";

import { GOOGLE_LOGIN_URL } from "@/api/auth";

export default function GoogleAuthButton() {
  return (
    <Button
      href={GOOGLE_LOGIN_URL}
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
