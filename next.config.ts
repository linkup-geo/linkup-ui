import type { NextConfig } from "next";

export default {
  // CLAUDE.md is this project's guide; don't generate an AGENTS.md next to it.
  agentRules: false,
  experimental: { agentUpgrade: false },
  poweredByHeader: false,
  typedRoutes: true,
  // The Content-Security-Policy changes with every request: see src/proxy.ts.
  headers: async () => [
    {
      source: "/:path*",
      headers: [
        { key: "X-Content-Type-Options", value: "nosniff" },
        // OpenStreetMap requires to know which site its tiles are shown on.
        { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
        {
          key: "Permissions-Policy",
          value: "geolocation=(self), camera=(), microphone=()",
        },
      ],
    },
  ],
} satisfies NextConfig;
