import { Box, Typography } from "@mui/material";

import UserAvatar from "@/components/auth/UserAvatar";
import { useAuth } from "@/contexts/AuthProvider";

export default function UserInfoSection() {
  const { user } = useAuth();
  return (
    <>
      {user && (
        <Box sx={{ display: "flex", alignItems: "center", gap: 1.5, mb: 2 }}>
          <UserAvatar id={user.id} size={36} displayName={user.displayName} />
          <Box>
            <Typography variant="subtitle1">{user.displayName}</Typography>
          </Box>
        </Box>
      )}
    </>
  );
}
