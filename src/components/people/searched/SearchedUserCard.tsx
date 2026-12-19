import { Box } from "@mui/material";

import UserAvatar from "@/components/auth/UserAvatar";
import { RouterLink } from "@/components/common/RouterLinks";
import FollowButton from "@/components/profile/FollowButton";
import type { SearchedUser } from "@/types/user";

export default function SearchedUserCard({ user }: { user: SearchedUser }) {
  return (
    <Box
      sx={{
        display: "flex",
        alignItems: "center",
        gap: 1.5,
        px: { xs: 2, sm: 3 },
        py: 1.5,
        borderBottom: 1,
        borderColor: "divider",
        "&:last-of-type": { borderBottom: 0 },
      }}
    >
      <RouterLink
        to="/users/$userId"
        params={{ userId: user.id }}
        aria-hidden
        tabIndex={-1}
      >
        <UserAvatar id={user.id} size={36} displayName={user.displayName} />
      </RouterLink>
      <RouterLink
        to="/users/$userId"
        params={{ userId: user.id }}
        variant="subtitle1"
        noWrap
        sx={{
          flexGrow: 1,
        }}
      >
        {user.displayName}
      </RouterLink>
      <FollowButton userId={user.id} isFollowed={user.isFollowed} />
    </Box>
  );
}
