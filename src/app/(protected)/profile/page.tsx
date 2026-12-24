import type { Metadata } from "next";

import ProfilePage from "./ProfilePage";

export const metadata: Metadata = { title: "Your profile" };

export default function Page() {
  return <ProfilePage />;
}
