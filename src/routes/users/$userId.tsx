import { Box } from "@mui/material";
import { queryOptions, useQuery } from "@tanstack/react-query";
import { createFileRoute, Navigate } from "@tanstack/react-router";

import { queryKeys } from "@/api/queryKeys";
import { getUser } from "@/api/users";
import NotFoundPage from "@/components/common/NotFoundPage";
import ProfileSkeleton from "@/components/profile/ProfileSkeleton";
import UserContent from "@/components/profile/UserContent";
import UserProfileCard from "@/components/user/UserProfileCard";
import { useAuth } from "@/contexts/AuthProvider";

const userQuery = (userId: string) =>
  queryOptions({
    queryKey: queryKeys.user(userId),
    queryFn: () => getUser(userId),
  });

export const Route = createFileRoute("/users/$userId")({
  // Starts loading on link hover; a missing user is handled by the page.
  loader: ({ context, params }) =>
    context.queryClient
      .ensureQueryData(userQuery(params.userId))
      .catch(() => null),
  head: ({ loaderData }) => ({
    meta: [
      { title: loaderData ? `${loaderData.displayName} · LinkUp` : "LinkUp" },
    ],
  }),
  component: UserPage,
});

function UserPage() {
  const { userId } = Route.useParams();
  const { user: currentUser } = useAuth();
  const { data: user, isLoading } = useQuery(userQuery(userId));

  if (currentUser?.id === userId) return <Navigate to="/profile" replace />;
  if (!isLoading && !user) {
    return (
      <NotFoundPage
        title="User not found"
        description="This account may have been removed."
      />
    );
  }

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
          <UserProfileCard user={user} />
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
