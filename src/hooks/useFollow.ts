import {
  type InfiniteData,
  type QueryKey,
  useMutation,
  useQueryClient,
} from "@tanstack/react-query";

import { queryKeys } from "@/api/queryKeys";
import { setFollow } from "@/api/users";
import type { PagedResult } from "@/types/api";
import type { SearchedUser, UserProfile } from "@/types/user";

type Variables = { userId: string; isFollowed: boolean };

/** Follows or unfollows a user, updating their profile and search results. */
export function useFollow() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ userId, isFollowed }: Variables) =>
      setFollow(userId, isFollowed),

    onMutate: async ({ userId, isFollowed }) => {
      const profileKey = queryKeys.user(userId);
      const searchKey = queryKeys.userSearches;
      await Promise.all([
        queryClient.cancelQueries({ queryKey: profileKey }),
        queryClient.cancelQueries({ queryKey: searchKey }),
      ]);

      const snapshot: [QueryKey, unknown][] = [
        [profileKey, queryClient.getQueryData(profileKey)],
        ...queryClient.getQueriesData({ queryKey: searchKey }),
      ];

      queryClient.setQueryData<UserProfile>(profileKey, (profile) =>
        !profile || profile.isFollowing === isFollowed
          ? profile
          : {
              ...profile,
              isFollowing: isFollowed,
              followersCount: profile.followersCount + (isFollowed ? 1 : -1),
            },
      );
      queryClient.setQueriesData<InfiniteData<PagedResult<SearchedUser>>>(
        { queryKey: searchKey },
        (data) =>
          data && {
            ...data,
            pages: data.pages.map((page) => ({
              ...page,
              items: page.items.map((user) =>
                user.id === userId ? { ...user, isFollowed } : user,
              ),
            })),
          },
      );

      return { snapshot };
    },

    onError: (_error, _variables, context) => {
      context?.snapshot.forEach(([key, data]) =>
        queryClient.setQueryData(key, data),
      );
    },

    onSettled: (_data, _error, { userId }) => {
      queryClient.invalidateQueries({ queryKey: queryKeys.user(userId) });
      queryClient.invalidateQueries({ queryKey: queryKeys.me });
    },
  });
}
