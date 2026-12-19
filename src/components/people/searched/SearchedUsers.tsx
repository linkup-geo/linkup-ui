import { PersonSearchOutlined } from "@mui/icons-material";
import { useInfiniteQuery } from "@tanstack/react-query";
import { useInView } from "react-intersection-observer";

import { queryKeys } from "@/api/queryKeys";
import { searchUsers } from "@/api/users";
import RouteLoader from "@/components/common/RouteLoader";
import Sheet from "@/components/common/Sheet";
import StatusPage from "@/components/common/StatusPage";
import { useDebounce } from "@/hooks/useDebounce";

import UsersLoading from "../UsersLoading";
import SearchedUserCard from "./SearchedUserCard";

export default function SearchedUsers({ query }: { query: string }) {
  const trimmed = query.trim();
  const debouncedQuery = useDebounce(trimmed, 300);

  const {
    data,
    isPending,
    isError,
    hasNextPage,
    isFetchingNextPage,
    fetchNextPage,
  } = useInfiniteQuery({
    queryKey: queryKeys.userSearch(debouncedQuery),
    queryFn: ({ pageParam }) => searchUsers(debouncedQuery, pageParam),
    initialPageParam: "0",
    getNextPageParam: (lastPage) => lastPage.nextCursor ?? undefined,
    enabled: debouncedQuery.length > 0,
  });

  const { ref: loadMoreRef } = useInView({
    rootMargin: "200px",
    onChange: (inView) => {
      if (inView && hasNextPage && !isFetchingNextPage) fetchNextPage();
    },
  });

  if (isPending || debouncedQuery !== trimmed)
    return (
      <Sheet>
        <UsersLoading cardCount={5} />
      </Sheet>
    );
  if (isError) {
    return (
      <StatusPage
        icon={<PersonSearchOutlined />}
        title="Search failed"
        description="Please try again."
      />
    );
  }

  const users = data.pages.flatMap((page) => page.items);
  if (users.length === 0) {
    return (
      <StatusPage
        icon={<PersonSearchOutlined />}
        title={`No one called “${debouncedQuery}”`}
        description="Check the spelling or try part of the name."
      />
    );
  }

  return (
    <>
      <Sheet>
        {users.map((user) => (
          <SearchedUserCard key={user.id} user={user} />
        ))}
      </Sheet>
      {hasNextPage && <div ref={loadMoreRef} />}
      {isFetchingNextPage && <RouteLoader label="Loading more people" />}
    </>
  );
}
