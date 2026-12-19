"use client";

import BackBar from "@/components/common/BackBar";
import PageColumn from "@/components/common/PageColumn";
import ProfileSkeleton from "@/components/profile/ProfileSkeleton";

/** Preloaded with the links to a profile, so it opens at once. */
export default function Loading() {
  return (
    <PageColumn isSection>
      <BackBar title="Profile" />
      <ProfileSkeleton />
    </PageColumn>
  );
}
