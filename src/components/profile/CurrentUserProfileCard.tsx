import { Box, Button, Card, CardContent, Divider } from "@mui/material";

import type { CurrentUser } from "@/types/user";

import EmailVerificationCall from "./EmailVerificationCall";
import FollowersInfo from "./FollowersInfo";
import ProfileHeader from "./ProfileHeader";

type CurrentUserProfileCardProps = {
  user: CurrentUser;
  onLogout: () => void;
  isLoggingOut: boolean;
};

export default function CurrentUserProfileCard({
  user,
  onLogout,
  isLoggingOut,
}: CurrentUserProfileCardProps) {
  return (
    <Box sx={{ width: "100%" }}>
      {!user.isVerified && <EmailVerificationCall />}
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
            <Button
              variant="outlined"
              size="small"
              loading={isLoggingOut}
              onClick={onLogout}
              sx={{ width: { xs: "100%", sm: "auto" } }}
            >
              Log out
            </Button>
          </Box>
          <Divider sx={{ my: 2 }} />
          <FollowersInfo
            followersCount={user.followersCount}
            followingCount={user.followingCount}
          />
        </CardContent>
      </Card>
    </Box>
  );
}
