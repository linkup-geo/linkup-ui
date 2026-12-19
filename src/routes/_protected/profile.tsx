import { Box } from "@mui/material";
import { useMutation } from "@tanstack/react-query";
import { createFileRoute, useNavigate } from "@tanstack/react-router";

import PageColumn from "@/components/common/PageColumn";
import CurrentUserProfileCard from "@/components/profile/CurrentUserProfileCard";
import ProfileSkeleton from "@/components/profile/ProfileSkeleton";
import UserContent from "@/components/profile/UserContent";
import { useAuth } from "@/contexts/AuthProvider";
import { showApiError } from "@/utils/toasts";

export const Route = createFileRoute("/_protected/profile")({
  head: () => ({ meta: [{ title: "Your profile · LinkUp" }] }),
  component: ProfilePage,
});

function ProfilePage() {
  const { user, logOut } = useAuth();
  const navigate = useNavigate();

  const logout = useMutation({
    mutationFn: logOut,
    onSuccess: () => navigate({ to: "/" }),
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
