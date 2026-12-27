"use client";

import { useQuery } from "@tanstack/react-query";
import { notFound, redirect } from "next/navigation";

import { queryKeys } from "@/api/queryKeys";
import { getUser } from "@/api/users";
import BackBar from "@/components/common/BackBar";
import ErrorPage from "@/components/common/ErrorPage";
import PageColumn from "@/components/common/PageColumn";
import ProfileSkeleton from "@/components/profile/ProfileSkeleton";
import UserContent from "@/components/profile/UserContent";
import UserProfileCard from "@/components/user/UserProfileCard";
import { useAuth } from "@/contexts/AuthProvider";
import { isMissing } from "@/utils/extractErrorMessage";

export default function UserPage({ userId }: { userId: string }) {
  const { user: currentUser } = useAuth();
  const {
    data: user,
    error,
    refetch,
  } = useQuery({
    queryKey: queryKeys.user(userId),
    queryFn: () => getUser(userId),
  });

  if (currentUser?.id === userId) redirect("/profile");
  if (isMissing(error)) notFound();
  if (error && !user) return <ErrorPage retry={refetch} />;

  return (
    <>
      <PageColumn isSection>
        <BackBar title="Profile" />
        {user ? <UserProfileCard user={user} /> : <ProfileSkeleton />}
      </PageColumn>
      {user && <UserContent key={user.id} userId={user.id} />}
    </>
  );
}
