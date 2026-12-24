"use client";

import { Box } from "@mui/material";
import { useMutation } from "@tanstack/react-query";

import PageColumn from "@/components/common/PageColumn";
import CurrentUserProfileCard from "@/components/profile/CurrentUserProfileCard";
import ProfileSkeleton from "@/components/profile/ProfileSkeleton";
import UserContent from "@/components/profile/UserContent";
import { useAuth } from "@/contexts/AuthProvider";
import { showApiError } from "@/utils/toasts";

export default function ProfilePage() {
  const { user, logOut } = useAuth();

  const logout = useMutation({
    mutationFn: logOut,
    onError: (error) => showApiError(error, "Failed to log out"),
  });

  return (
    <>
      <Box sx={{ pt: { xs: 0, sm: 3 } }}>
        <PageColumn isSection>
          {user ? (
            <CurrentUserProfileCard
              user={user}
              onLogout={() => logout.mutate()}
              isLoggingOut={logout.isPending}
            />
          ) : (
            <ProfileSkeleton />
          )}
        </PageColumn>
      </Box>
      {user && <UserContent userId={user.id} />}
    </>
  );
}
