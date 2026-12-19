"use client";

import { useRouter } from "next/navigation";
import { type ReactNode, useEffect } from "react";

import RouteLoader from "@/components/common/RouteLoader";
import { useAuth } from "@/contexts/AuthProvider";
import { loginHref } from "@/utils/links";

/** Sends people to the login page when their session ends on its pages. */
export default function RequireLogin({ children }: { children: ReactNode }) {
  const { isLoggedIn } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (isLoggedIn) return;
    const { pathname, search } = window.location;
    router.replace(loginHref(pathname + search));
  }, [isLoggedIn, router]);

  return isLoggedIn ? children : <RouteLoader label="Loading the page" />;
}
