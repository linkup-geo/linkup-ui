import VerifiedIcon from "@mui/icons-material/Verified";
import { Box, Typography } from "@mui/material";

import type { CurrentUser, UserProfile } from "@/types/user";

import UserAvatar from "../auth/UserAvatar";

export default function ProfileHeader({
  user,
}: {
  user: CurrentUser | UserProfile;
}) {
  return (
    <Box
      sx={{
        display: "flex",
        alignItems: "center",
        gap: 1.5,
      }}
    >
      <UserAvatar id={user.id} displayName={user.displayName} size={48} />
      <Box>
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            gap: 0.5,
          }}
        >
          <Typography
            variant="h6"
            noWrap
            sx={{
              fontWeight: 500,
              maxWidth: 180,
            }}
          >
            {user.displayName}
          </Typography>
          {user.isVerified && (
            <VerifiedIcon
              color="primary"
              fontSize="small"
              sx={{ verticalAlign: "middle" }}
            />
          )}
        </Box>
        {"email" in user && (
          <Typography
            variant="subtitle2"
            noWrap
            sx={{
              color: "text.secondary",
            }}
          >
            {user.email}
          </Typography>
        )}
      </Box>
    </Box>
  );
}
