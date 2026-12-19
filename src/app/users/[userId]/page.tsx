import type { Metadata } from "next";

import { getPublicUser } from "@/server/publicApi";

import UserPage from "./UserPage";

type Props = PageProps<"/users/[userId]">;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { userId } = await params;
  const user = await getPublicUser(userId);
  return { title: user?.displayName ?? "Profile" };
}

export default async function Page({ params }: Props) {
  const { userId } = await params;
  return <UserPage userId={userId} />;
}
