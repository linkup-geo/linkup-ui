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
  openGraph: { siteName: "LinkUp", type: "website" },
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
  const session = (await cookies()).get(SESSION_COOKIE)?.value;
  const user = session ? await loadCurrentUser() : null;

  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://res.cloudinary.com" />
      </head>
      <body>
        <AppRouterCacheProvider>
          <Providers session={session} user={user}>
            <AppShell>{children}</AppShell>
          </Providers>
        </AppRouterCacheProvider>
      </body>
    </html>
  );
}
