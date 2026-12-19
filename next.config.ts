import type { NextConfig } from "next";

export default {
  // CLAUDE.md is this project's guide; don't generate an AGENTS.md next to it.
  agentRules: false,
  poweredByHeader: false,
  typedRoutes: true,
} satisfies NextConfig;
