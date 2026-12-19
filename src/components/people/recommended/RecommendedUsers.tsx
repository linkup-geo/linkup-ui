import { Typography } from "@mui/material";
import { useQuery } from "@tanstack/react-query";

import { queryKeys } from "@/api/queryKeys";
import { getRecommendedUsers } from "@/api/users";
import Sheet from "@/components/common/Sheet";

import UsersLoading from "../UsersLoading";
import RecommendedUserCard from "./RecommendedUserCard";

export default function RecommendedUsers() {
  const {
    data: users,
    isPending,
    isError,
  } = useQuery({
    queryKey: queryKeys.recommendedUsers,
    queryFn: getRecommendedUsers,
  });

  // Suggestions are optional: say nothing when there are none or they fail.
  if (isError || users?.length === 0) return null;

  return (
    <Sheet>
      <Typography
        variant="body2"
        component="h2"
        sx={{ color: "text.secondary", px: { xs: 2, sm: 3 }, pt: 2, pb: 0.5 }}
      >
        Suggested for you
      </Typography>
      {isPending ? (
        <UsersLoading cardCount={5} />
      ) : (
        users.map((info) => (
          <RecommendedUserCard key={info.user.id} userInfo={info} />
        ))
      )}
    </Sheet>
  );
}
