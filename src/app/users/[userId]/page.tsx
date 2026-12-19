import type { Metadata } from "next";

import { loadUser } from "@/server/api";
import { plural } from "@/utils/plural";

import UserPage from "./UserPage";

type Props = PageProps<"/users/[userId]">;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { userId } = await params;
  const user = await loadUser(userId);
  if (!user) return { title: "Profile" };

  const title = user.displayName;
  const description = `${plural(user.followersCount, "follower")} on LinkUp`;
  return {
    title,
    description,
    openGraph: { siteName: "LinkUp", type: "profile", title, description },
  };
}

export default async function Page({ params }: Props) {
  const { userId } = await params;
  return <UserPage userId={userId} />;
}
