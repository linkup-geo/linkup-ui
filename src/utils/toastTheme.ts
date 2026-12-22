import type { Theme } from "@mui/material/styles";

import { RADIUS } from "@/theme";

export const getToastStyle = (theme: Theme) => ({
  background: theme.palette.toast.main,
  color: theme.palette.toast.contrastText,
  border: `1px solid ${theme.palette.toast.dark}`,
  boxShadow: "none",
  borderRadius: RADIUS.control,
  fontFamily: theme.typography.fontFamily,
  fontSize: theme.typography.body2.fontSize,
  fontWeight: 500,
  padding: "10px 16px",
  display: "flex",
  alignItems: "center",
  gap: "8px",
});
