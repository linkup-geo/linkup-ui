import { Box, Card, CardContent, Divider } from "@mui/material";

import FollowButton from "@/components/profile/FollowButton";
import FollowersInfo from "@/components/profile/FollowersInfo";
import ProfileHeader from "@/components/profile/ProfileHeader";
import type { UserProfile } from "@/types/user";

export default function UserProfileCard({ user }: { user: UserProfile }) {
  return (
    <Card>
      <CardContent>
        <Box
          sx={{
            display: "flex",
            alignItems: { xs: "center", sm: "start" },
            justifyContent: "space-between",
            flexDirection: { xs: "column", sm: "row" },
            gap: 3,
          }}
        >
          <ProfileHeader user={user} />
          <FollowButton
            userId={user.id}
            isFollowed={user.isFollowing}
            showIcon
            sx={{ width: { xs: "100%", sm: "auto" } }}
          />
        </Box>
        <Divider sx={{ my: 2 }} />
        <FollowersInfo
          followersCount={user.followersCount}
          followingCount={user.followingCount}
        />
      </CardContent>
    </Card>
  );
}
