import type { Metadata } from "next";

import CreatePostPage from "./CreatePostPage";

export const metadata: Metadata = { title: "New post" };

export default function Page() {
  return <CreatePostPage />;
}
