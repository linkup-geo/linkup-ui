import type { Metadata } from "next";

import ConfirmEmailPage from "./ConfirmEmailPage";

export const metadata: Metadata = { title: "Confirm email" };

export default function Page() {
  return <ConfirmEmailPage />;
}
