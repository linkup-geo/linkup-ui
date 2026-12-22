import { Close, PlaceOutlined } from "@mui/icons-material";
import { Box, Button, IconButton } from "@mui/material";

import type { PostLocation } from "@/types/post";

type SelectLocationButtonProps = {
  location: PostLocation | null;
  /** Leave out when the location can't be removed. */
  onRemove?: () => void;
  setModalOpen: (value: boolean) => void;
};

export default function SelectLocationButton({
  location,
  onRemove,
  setModalOpen,
}: SelectLocationButtonProps) {
  return (
    <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
      <Button
        startIcon={<PlaceOutlined />}
        onClick={() => setModalOpen(true)}
        sx={{ minWidth: 0, justifyContent: "flex-start" }}
      >
        <Box
          component="span"
          sx={{
            overflow: "hidden",
            textOverflow: "ellipsis",
            whiteSpace: "nowrap",
          }}
        >
          {location ? location.address || "Place on the map" : "Add location"}
        </Box>
      </Button>
      {location && onRemove && (
        <IconButton aria-label="Remove location" onClick={onRemove}>
          <Close fontSize="small" />
        </IconButton>
      )}
    </Box>
  );
}
