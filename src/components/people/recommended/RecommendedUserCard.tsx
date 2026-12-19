import { Box, Typography } from "@mui/material";
import { useState } from "react";

import UserAvatar from "@/components/auth/UserAvatar";
import { RouterLink } from "@/components/common/RouterLinks";
import FollowButton from "@/components/profile/FollowButton";
import type { RecommendedUser } from "@/types/user";
import { plural } from "@/utils/plural";

function reason({ followersCount, sameLocationsCount }: RecommendedUser) {
  if (followersCount) return plural(followersCount, "follower");
  if (sameLocationsCount)
    return `${plural(sameLocationsCount, "place")} in common`;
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
      <Box sx={{ flexGrow: 1, minWidth: 0 }}>
        <RouterLink
          to="/users/$userId"
          params={{ userId: user.id }}
          variant="subtitle1"
          noWrap
          sx={{
            display: "block",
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
