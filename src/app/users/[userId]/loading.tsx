"use client";

import { useParams } from "next/navigation";

import UserPage from "./UserPage";

/** Preloaded with the links to a profile, so it opens and loads at once. */
export default function Loading() {
  const { userId } = useParams<{ userId: string }>();
  return <UserPage userId={userId} />;
}
