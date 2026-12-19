"use client";

import { Box } from "@mui/material";
import dynamic from "next/dynamic";
import type { ReactNode } from "react";

import Header from "@/components/auth/Header";

import OfflineNotice from "./OfflineNotice";

// Loaded only in development, so devtools never reach the production bundle.
const Devtools =
  process.env.NODE_ENV === "development"
    ? dynamic(() => import("./Devtools"), { ssr: false })
    : () => null;

/** The header and the page under it. */
export default function AppShell({ children }: { children: ReactNode }) {
  return (
    <>
      <Box
        sx={{
          minHeight: "100dvh",
          display: "flex",
          flexDirection: "column",
          bgcolor: "background.default",
        }}
      >
        <Header />
        <Box
          component="main"
          sx={{
            flexGrow: 1,
            display: "flex",
            flexDirection: "column",
            pl: "env(safe-area-inset-left)",
            pr: "env(safe-area-inset-right)",
          }}
        >
          {children}
        </Box>
      </Box>
      <OfflineNotice />
      <Devtools />
    </>
  );
}
