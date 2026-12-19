import VerifiedIcon from "@mui/icons-material/Verified";
import { Box, Card, CardContent, Typography } from "@mui/material";
import type { ReactNode } from "react";

import UserAvatar from "@/components/auth/UserAvatar";
import { plural } from "@/utils/plural";

type ProfileCardProps = {
  user: {
    id: string;
    displayName: string;
    isVerified: boolean;
    followersCount: number;
    followingCount: number;
  };
  email?: string;
  /** The button beside the name; below it on phones. */
  action: ReactNode;
};

export default function ProfileCard({ user, email, action }: ProfileCardProps) {
  return (
    <Card
      sx={{
        borderRadius: { xs: 0, sm: 2 },
        borderInlineWidth: { xs: 0, sm: "1px" },
      }}
    >
      <CardContent
        sx={{
          display: "flex",
          flexDirection: { xs: "column", sm: "row" },
          alignItems: { xs: "stretch", sm: "center" },
          gap: 2,
        }}
      >
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            gap: 2,
            flex: 1,
            minWidth: 0,
          }}
        >
          <UserAvatar id={user.id} displayName={user.displayName} size={64} />
          <Box sx={{ minWidth: 0 }}>
            <Box sx={{ display: "flex", alignItems: "center", gap: 0.5 }}>
              <Typography variant="h2" component="p" noWrap>
                {user.displayName}
              </Typography>
              {user.isVerified && (
                <VerifiedIcon
                  color="primary"
                  titleAccess="Verified"
                  sx={{ fontSize: 18 }}
                />
              )}
            </Box>
            {email && (
              <Typography
                variant="body2"
                noWrap
                sx={{ color: "text.secondary" }}
              >
                {email}
              </Typography>
            )}
            <Typography variant="body2" sx={{ color: "text.secondary" }}>
              {plural(user.followersCount, "follower")} · {user.followingCount}{" "}
              following
            </Typography>
          </Box>
        </Box>
        {action}
      </CardContent>
    </Card>
  );
}
