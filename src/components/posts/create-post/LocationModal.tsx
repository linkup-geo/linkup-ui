import {
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  TextField,
  useMediaQuery,
  useTheme,
} from "@mui/material";
import { useState } from "react";

import { reverseGeocode } from "@/api/geo";
import { SMALL_ZOOM } from "@/constants/posts";
import type { Coordinates, PostLocation } from "@/types/post";

import Map from "../location/Map";

type LocationModalProps = {
  open: boolean;
  onClose: () => void;
  onSave: (location: PostLocation) => void;
  initialLocation: PostLocation | null;
};

export default function LocationModal({
  open,
  onClose,
  ...props
}: LocationModalProps) {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("md"));

  return (
    <Dialog
      open={open}
      onClose={onClose}
      maxWidth="md"
      fullWidth
      fullScreen={isMobile}
    >
      {/* Dialog content unmounts when closed, so each opening starts from initialLocation. */}
      <LocationPickerContent onClose={onClose} {...props} />
    </Dialog>
  );
}

function LocationPickerContent({
  onClose,
  onSave,
  initialLocation,
}: Omit<LocationModalProps, "open">) {
  const [location, setLocation] = useState(initialLocation);
  const [isLookingUp, setIsLookingUp] = useState(false);

  const handleSelect = async (coordinates: Coordinates) => {
    setLocation({ ...coordinates, address: null });
    setIsLookingUp(true);
    const address = await reverseGeocode(coordinates);
    setIsLookingUp(false);
    setLocation((current) =>
      current?.latitude === coordinates.latitude &&
      current.longitude === coordinates.longitude
        ? { ...current, address }
        : current,
    );
  };

  return (
    <>
      <DialogTitle>Choose a location</DialogTitle>
      <DialogContent>
        <Map
          handleSelect={handleSelect}
          mapCenter={
            location ? [location.latitude, location.longitude] : undefined
          }
          zoom={SMALL_ZOOM}
          boxStyles={{
            height: "clamp(200px, 50dvh, 480px)",
            mb: 3,
            borderRadius: 1,
            overflow: "hidden",
          }}
        />
        <TextField
          fullWidth
          label="Address"
          placeholder={isLookingUp ? "Looking up the address…" : undefined}
          helperText={location ? undefined : "Click the map to place the post."}
          disabled={!location}
          value={location?.address ?? ""}
          onChange={(event) =>
            setLocation(
              (current) =>
                current && { ...current, address: event.target.value },
            )
          }
        />
      </DialogContent>
      <DialogActions>
        <Button onClick={onClose}>Cancel</Button>
        <Button
          variant="contained"
          disabled={!location}
          onClick={() => {
            if (location) onSave(location);
            onClose();
          }}
        >
          Save
        </Button>
      </DialogActions>
    </>
  );
}
