import { alpha, createTheme } from "@mui/material/styles";

declare module "@mui/material/styles" {
  interface Palette {
    toast: Palette["primary"];
  }
  interface PaletteOptions {
    toast?: PaletteOptions["primary"];
  }
}

const GREEN = "#2e7d32";
const INK = "#1a3c34";
const FIELD_BORDER = "#7d948c";

/**
 * The only corner radii in the app. Surfaces hold content (feeds, cards,
 * dialogs); controls sit inside them (buttons, fields, photos, menus).
 */
export const RADIUS = { surface: "24px", control: "12px", pill: "999px" };

/** The header's height, for what sticks below it. */
export const HEADER_HEIGHT = { xs: 56, sm: 64 };

const theme = createTheme({
  palette: {
    mode: "light",
    primary: {
      main: GREEN,
      light: "#4caf50",
      dark: "#1b5e20",
      contrastText: "#ffffff",
    },
    secondary: {
      main: "#ff8c00",
      light: "#ffb74d",
      dark: "#c25e00",
      contrastText: "#ffffff",
    },
    toast: {
      main: "#424242",
      dark: "#212121",
      contrastText: "#ffffff",
    },
    background: {
      default: "#f0f7f4",
      paper: "#ffffff",
    },
    text: {
      primary: INK,
      secondary: "#4a635d",
    },
    // 12% ink on white, but opaque: overlapping lines must not turn darker.
    divider: "#e3e8e7",
    // One interaction colour for rows, menus and buttons.
    action: {
      hover: alpha(GREEN, 0.06),
      hoverOpacity: 0.06,
      selected: alpha(GREEN, 0.12),
      selectedOpacity: 0.12,
    },
    error: { main: "#d32f2f" },
    warning: { main: "#ff9800" },
    info: { main: "#0288d1" },
    success: { main: GREEN },
  },
  shape: { borderRadius: 12 },
  typography: {
    fontFamily: "'Inter Variable', Inter, Roboto, Arial, sans-serif",
    h1: { fontSize: "1.5rem", fontWeight: 700, lineHeight: 1.3 },
    h2: { fontSize: "1.125rem", fontWeight: 600, lineHeight: 1.4 },
    h3: { fontSize: "1rem", fontWeight: 600, lineHeight: 1.4 },
    subtitle1: { fontSize: "0.9375rem", fontWeight: 600, lineHeight: 1.4 },
    body1: { fontSize: "0.9375rem", lineHeight: 1.45 },
    body2: { fontSize: "0.875rem", lineHeight: 1.45 },
    caption: { fontSize: "0.8125rem", lineHeight: 1.4 },
    button: { fontSize: "0.9375rem", fontWeight: 600, textTransform: "none" },
  },
  components: {
    MuiCssBaseline: {
      styleOverrides: {
        "a:focus-visible": {
          outline: `2px solid ${GREEN}`,
          outlineOffset: 2,
        },
      },
    },
    MuiButton: {
      defaultProps: { disableElevation: true },
      styleOverrides: {
        root: { borderRadius: RADIUS.control, minHeight: 40 },
        sizeSmall: { fontSize: "0.875rem", minHeight: 36 },
        sizeLarge: { minHeight: 48 },
      },
    },
    MuiCard: {
      defaultProps: { elevation: 0 },
      styleOverrides: {
        root: ({ theme }) => ({
          border: `1px solid ${theme.palette.divider}`,
          borderRadius: RADIUS.surface,
        }),
      },
    },
    MuiCardContent: {
      styleOverrides: {
        root: ({ theme }) => ({
          padding: 24,
          // MUI adds extra space below the last content; keep the sides even.
          "&:last-child": { paddingBottom: 24 },
          [theme.breakpoints.down("sm")]: {
            padding: 16,
            "&:last-child": { paddingBottom: 16 },
          },
        }),
      },
    },
    MuiDialog: {
      styleOverrides: {
        paper: ({ ownerState }) =>
          ownerState.fullScreen ? {} : { borderRadius: RADIUS.surface },
      },
    },
    MuiDialogActions: {
      styleOverrides: { root: { padding: "8px 24px 24px" } },
    },
    MuiOutlinedInput: {
      styleOverrides: {
        root: {
          "&:not(.Mui-error, .Mui-disabled) .MuiOutlinedInput-notchedOutline": {
            borderColor: FIELD_BORDER,
          },
          "&.Mui-focused:not(.Mui-error) .MuiOutlinedInput-notchedOutline": {
            borderColor: GREEN,
          },
        },
      },
    },
    MuiTabs: {
      styleOverrides: {
        root: { minHeight: 0 },
        indicator: { display: "none" },
        list: { gap: 8 },
      },
    },
    MuiTab: {
      styleOverrides: {
        root: ({ theme }) => ({
          minHeight: 36,
          minWidth: 88,
          padding: "0 16px",
          border: `1px solid ${theme.palette.divider}`,
          borderRadius: RADIUS.pill,
          fontSize: "0.875rem",
          color: theme.palette.text.secondary,
          backgroundColor: theme.palette.background.paper,
          "@media (hover: hover)": {
            "&:hover:not(.Mui-selected)": {
              backgroundImage: `linear-gradient(${theme.palette.action.hover}, ${theme.palette.action.hover})`,
            },
          },
          "&.Mui-selected": {
            backgroundColor: GREEN,
            borderColor: GREEN,
            color: theme.palette.primary.contrastText,
          },
          "@media (pointer: coarse)": { minHeight: 40 },
        }),
      },
    },
  },
});

export default theme;
