import { Button } from "@mui/material";

import type { CurrentUser } from "@/types/user";

import EmailVerificationCall from "./EmailVerificationCall";
import ProfileCard from "./ProfileCard";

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
    <>
      {!user.isVerified && <EmailVerificationCall />}
      <ProfileCard
        user={user}
        email={user.email}
        action={
          <Button variant="outlined" loading={isLoggingOut} onClick={onLogout}>
            Log out
          </Button>
        }
      />
    </>
  );
}
