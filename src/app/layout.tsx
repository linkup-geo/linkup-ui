import "@fontsource-variable/inter";
import "@/styles.css";

import { AppRouterCacheProvider } from "@mui/material-nextjs/v16-appRouter";
import type { Metadata, Viewport } from "next";
import { cookies } from "next/headers";
import type { ReactNode } from "react";

import AppShell from "@/components/common/AppShell";
import { loadCurrentUser } from "@/server/api";
import { SESSION_COOKIE } from "@/server/sessionCookies";

import Providers from "./providers";

export const metadata: Metadata = {
  title: { default: "LinkUp", template: "%s · LinkUp" },
  description: "LinkUp: share places and see what people post around you.",
  manifest: "/manifest.json",
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "48x48" },
      { url: "/favicon.svg", type: "image/svg+xml" },
    ],
    apple: "/apple-touch-icon.png",
  },
};

export const viewport: Viewport = {
  viewportFit: "cover",
  themeColor: "#ffffff",
};

export default async function RootLayout({
  children,
}: {
  children: ReactNode;
}) {
  const hasSession = (await cookies()).has(SESSION_COOKIE);
  const user = hasSession ? await loadCurrentUser() : null;

  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://res.cloudinary.com" />
      </head>
      <body>
        <AppRouterCacheProvider>
          <Providers hasSession={hasSession} user={user}>
            <AppShell>{children}</AppShell>
          </Providers>
        </AppRouterCacheProvider>
      </body>
    </html>
  );
}
