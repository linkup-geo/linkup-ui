import type { Metadata } from "next";

import LocationsPage from "./LocationsPage";

export const metadata: Metadata = { title: "Posts nearby" };

export default function Page() {
  return <LocationsPage />;
}
