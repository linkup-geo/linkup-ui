import { ToggleButton, ToggleButtonGroup } from "@mui/material";

import { RADIUS_OPTIONS_KM } from "@/constants/posts";

const label = (km: number) => (km < 1 ? `${km * 1000} m` : `${km} km`);

type RadiusPickerProps = {
  radius: number;
  onChange: (radius: number) => void;
};

/** Every search radius in one row, so each is a single tap away. */
export default function RadiusPicker({ radius, onChange }: RadiusPickerProps) {
  return (
    <ToggleButtonGroup
      exclusive
      value={radius}
      onChange={(_, next: number | null) => next !== null && onChange(next)}
      aria-label="Search radius"
      sx={{
        // With very large text the row scrolls.
        maxWidth: "100%",
        overflowX: "auto",
        bgcolor: "background.paper",
        border: 1,
        borderColor: "divider",
        p: "3px",
        "& .MuiToggleButton-root": {
          height: 40,
          px: { xs: 1.25, sm: 1.5 },
          border: 0,
          // Concentric with the group's corner, 4px further out.
          borderRadius: "8px !important",
          typography: "caption",
          fontWeight: 600,
          textTransform: "none",
          whiteSpace: "nowrap",
          color: "text.secondary",
          "&.Mui-selected, &.Mui-selected:hover": {
            bgcolor: "primary.main",
            color: "primary.contrastText",
          },
        },
      }}
    >
      {RADIUS_OPTIONS_KM.map((km) => (
        <ToggleButton key={km} value={km}>
          {label(km)}
        </ToggleButton>
      ))}
    </ToggleButtonGroup>
  );
}
