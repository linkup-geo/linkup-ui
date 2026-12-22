import FollowButton from "@/components/profile/FollowButton";
import ProfileCard from "@/components/profile/ProfileCard";
import type { UserProfile } from "@/types/user";

export default function UserProfileCard({ user }: { user: UserProfile }) {
  return (
    <ProfileCard
      user={user}
      action={
        <FollowButton
          userId={user.id}
          isFollowed={user.isFollowing}
          prominent
        />
      }
    />
  );
}
