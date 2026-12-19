import { Typography } from "@mui/material";
import type { Route } from "next";

import { RouterLink } from "@/components/common/RouterLinks";

type AuthPromptProps = {
  text?: string;
  linkText: string;
  href: Route;
};

export default function AuthPrompt({ text, linkText, href }: AuthPromptProps) {
  return (
    <Typography variant="body2" align="center" sx={{ color: "text.secondary" }}>
      {text && `${text} `}
      <RouterLink
        href={href}
        sx={{
          color: "primary.main",
          fontWeight: 600,
          display: "inline-block",
          py: 0.5,
          textDecoration: "none",
          "&:hover": {
            textDecoration: "underline",
          },
        }}
      >
        {linkText}
      </RouterLink>
    </Typography>
  );
}
