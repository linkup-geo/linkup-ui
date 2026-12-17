import { Typography } from "@mui/material";
import { useQuery } from "@tanstack/react-query";

import { queryKeys } from "@/api/queryKeys";
import { getRecommendedUsers } from "@/api/users";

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
    <>
      <Typography
        variant="overline"
        component="h2"
        sx={{ display: "block", color: "text.secondary", px: 2, pt: 1 }}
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
    </>
  );
}
