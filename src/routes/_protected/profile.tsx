import { Box } from "@mui/material";
import { useMutation } from "@tanstack/react-query";
import { createFileRoute, useNavigate } from "@tanstack/react-router";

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
    <Box
      sx={{
        width: "100%",
        maxWidth: 650,
        mx: "auto",
        px: { xs: 0, sm: 2 },
        py: 4,
      }}
    >
      {user ? (
        <>
          <CurrentUserProfileCard
            user={user}
            onLogout={() => logout.mutate()}
            isLoggingOut={logout.isPending}
          />
          <Box sx={{ mt: 3 }}>
            <UserContent userId={user.id} />
          </Box>
        </>
      ) : (
        <ProfileSkeleton />
      )}
    </Box>
  );
}
