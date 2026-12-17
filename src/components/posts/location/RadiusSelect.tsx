import { MenuItem, TextField } from "@mui/material";

import { RADIUS_OPTIONS_KM } from "@/constants/posts";

const label = (km: number) => (km < 1 ? `${km * 1000} m` : `${km} km`);

type RadiusSelectProps = {
  radius: number;
  onChange: (radius: number) => void;
};

export default function RadiusSelect({ radius, onChange }: RadiusSelectProps) {
  return (
    <TextField
      select
      size="small"
      label="Radius"
      value={radius}
      onChange={(event) => onChange(Number(event.target.value))}
      sx={{ minWidth: 110, bgcolor: "background.paper", borderRadius: 1 }}
    >
      {/* Keep a radius from a shared link selectable even if it isn't a preset. */}
      {[...new Set([...RADIUS_OPTIONS_KM, radius])]
        .sort((a, b) => a - b)
        .map((km) => (
          <MenuItem key={km} value={km}>
            {label(km)}
          </MenuItem>
        ))}
    </TextField>
  );
}
