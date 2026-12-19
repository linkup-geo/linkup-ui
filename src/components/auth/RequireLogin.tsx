"use client";

import { useRouter } from "next/navigation";
import { type ReactNode, useEffect } from "react";

import { restoreSession } from "@/api/session";
import { getAccessToken } from "@/api/token";
import RouteLoader from "@/components/common/RouteLoader";
import { useAuth } from "@/contexts/AuthProvider";
import { loginHref } from "@/utils/links";

/** Shows its pages to logged-in users and sends visitors to the login page. */
export default function RequireLogin({ children }: { children: ReactNode }) {
  const { isLoggedIn } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (isLoggedIn) return;
    let cancelled = false;
    // The session may still be on its way; only then is this a visitor.
    const decide = () => {
      if (cancelled || getAccessToken()) return;
      const { pathname, search } = window.location;
      router.replace(loginHref(pathname + search));
    };
    restoreSession().then(decide, decide);
    return () => {
      cancelled = true;
    };
  }, [isLoggedIn, router]);

  return isLoggedIn ? children : <RouteLoader label="Loading the page" />;
}
