"use client";

import type { Route } from "next";
import { useRouter } from "next/navigation";
import { type ReactNode, useEffect } from "react";

import RouteLoader from "@/components/common/RouteLoader";
import { useAuth } from "@/contexts/AuthProvider";

/**
 * Shows its page to visitors only. It also moves people on after they log in,
 * so the page itself must not navigate.
 */
export default function GuestOnly({
  destination,
  children,
}: {
  destination: Route;
  children: ReactNode;
}) {
  const { isLoggedIn } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (isLoggedIn) router.replace(destination);
  }, [isLoggedIn, destination, router]);

  return isLoggedIn ? <RouteLoader label="Loading the page" /> : children;
}
