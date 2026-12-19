import type { ReactNode } from "react";

import RequireLogin from "@/components/auth/RequireLogin";

export default function ProtectedLayout({ children }: { children: ReactNode }) {
  return <RequireLogin>{children}</RequireLogin>;
}
