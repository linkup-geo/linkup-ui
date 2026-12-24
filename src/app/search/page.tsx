import type { Metadata } from "next";

import SearchPage from "./SearchPage";

export const metadata: Metadata = { title: "Find people" };

export default function Page() {
  return <SearchPage />;
}
