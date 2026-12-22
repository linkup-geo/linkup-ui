import { Box, Typography } from "@mui/material";
import { Link } from "@tanstack/react-router";
import { useState } from "react";

import UserAvatar from "@/components/auth/UserAvatar";
import { RouterLink } from "@/components/common/RouterLinks";
import FollowButton from "@/components/profile/FollowButton";
import type { RecommendedUser } from "@/types/user";

function reason({ followersCount, sameLocationsCount }: RecommendedUser) {
  if (followersCount) return `${followersCount} followers`;
  if (sameLocationsCount) return `${sameLocationsCount} places in common`;
  return "";
}

export default function RecommendedUserCard({
  userInfo,
}: {
  userInfo: RecommendedUser;
}) {
  const { user } = userInfo;
  // Suggestions don't carry a follow state: everyone suggested is unfollowed.
  const [isFollowed, setIsFollowed] = useState(false);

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
      <Box sx={{ flexGrow: 1, minWidth: 0 }}>
        <RouterLink
          to="/users/$userId"
          params={{ userId: user.id }}
          variant="subtitle1"
          noWrap
          sx={{
            display: "block",
            fontWeight: 600,
            color: "inherit",
            textDecoration: "none",
          }}
        >
          {user.displayName}
        </RouterLink>
        <Typography variant="body2" noWrap sx={{ color: "text.secondary" }}>
          {reason(userInfo)}
        </Typography>
      </Box>
      <FollowButton
        userId={user.id}
        isFollowed={isFollowed}
        onChange={setIsFollowed}
      />
    </Box>
  );
}
