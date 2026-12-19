import { Typography } from "@mui/material";

import { RouterLink } from "@/components/common/RouterLinks";

type AuthPromptProps = {
  text?: string;
  linkText: string;
  to: string;
};

export default function AuthPrompt({ text, linkText, to }: AuthPromptProps) {
  return (
    <Typography variant="body2" align="center" sx={{ color: "text.secondary" }}>
      {text && `${text} `}
      <RouterLink
        to={to}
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
