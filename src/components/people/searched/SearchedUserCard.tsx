import { Box } from "@mui/material";
import { Link } from "@tanstack/react-router";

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
        gap: 2,
        px: 2,
        py: 1.5,
        borderBottom: 1,
        borderColor: "divider",
      }}
    >
      <Link
        to="/users/$userId"
        params={{ userId: user.id }}
        aria-hidden
        tabIndex={-1}
      >
        <UserAvatar id={user.id} size={42} displayName={user.displayName} />
      </Link>
      <RouterLink
        to="/users/$userId"
        params={{ userId: user.id }}
        variant="subtitle1"
        noWrap
        sx={{
          flexGrow: 1,
          fontWeight: 600,
          color: "inherit",
          textDecoration: "none",
        }}
      >
        {user.displayName}
      </RouterLink>
      <FollowButton userId={user.id} isFollowed={user.isFollowed} />
    </Box>
  );
}
