import "@fontsource-variable/inter";
import "@/styles.css";

import { AppRouterCacheProvider } from "@mui/material-nextjs/v16-appRouter";
import type { Metadata, Viewport } from "next";
import { cookies, headers } from "next/headers";
import type { ReactNode } from "react";

import AppShell from "@/components/common/AppShell";
import { loadCurrentUser } from "@/server/api";
import { NONCE_HEADER } from "@/server/contentSecurityPolicy";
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

/**
 * A reloaded page starts from the top: a feed has only its first posts again,
 * so the browser couldn't find the old place. Browsers decide to return there
 * before any script runs, so this turns it off when someone leaves the page.
 * For coming back from another site it keeps the place itself.
 */
const START_RELOADS_AT_TOP = `{
  const KEY = "linkup:left-at";
  // On again once the page has loaded, for going back inside the app.
  addEventListener("pageshow", () => setTimeout(() => {
    history.scrollRestoration = "auto";
  }));
  addEventListener("pagehide", () => {
    history.scrollRestoration = "manual";
    try { sessionStorage.setItem(KEY, JSON.stringify([location.href, scrollY])); } catch {}
  });
  if (performance.getEntriesByType("navigation")[0]?.type === "back_forward")
    addEventListener("DOMContentLoaded", () => {
      try {
        const [href, top] = JSON.parse(sessionStorage.getItem(KEY));
        if (href === location.href) scrollTo(0, top);
      } catch {}
    });
}`;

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
        <script
          nonce={(await headers()).get(NONCE_HEADER) ?? undefined}
          // Browsers hide the nonce from scripts, React included.
          suppressHydrationWarning
          dangerouslySetInnerHTML={{ __html: START_RELOADS_AT_TOP }}
        />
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
