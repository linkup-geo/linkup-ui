"use client";

import { useQuery } from "@tanstack/react-query";
import { redirect } from "next/navigation";

import { queryKeys } from "@/api/queryKeys";
import { getUser } from "@/api/users";
import BackBar from "@/components/common/BackBar";
import NotFoundPage from "@/components/common/NotFoundPage";
import PageColumn from "@/components/common/PageColumn";
import ProfileSkeleton from "@/components/profile/ProfileSkeleton";
import UserContent from "@/components/profile/UserContent";
import UserProfileCard from "@/components/user/UserProfileCard";
import { useAuth } from "@/contexts/AuthProvider";

export default function UserPage({ userId }: { userId: string }) {
  const { user: currentUser } = useAuth();
  const { data: user, isLoading } = useQuery({
    queryKey: queryKeys.user(userId),
    queryFn: () => getUser(userId),
  });

  if (currentUser?.id === userId) redirect("/profile");
  if (!isLoading && !user) {
    return (
      <NotFoundPage
        title="User not found"
        description="This account may have been removed."
      />
    );
  }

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
