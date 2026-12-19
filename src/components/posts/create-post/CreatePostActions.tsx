import { Box, Button } from "@mui/material";
import { useNavigate } from "@tanstack/react-router";
import React from "react";

import SelectImagesInput from "./SelectImagesInput";

type CreatePostActionsProps = {
  isPending: boolean;
  handleImageSelect: (event: React.ChangeEvent<HTMLInputElement>) => void;
  selectedImages: File[];
};

export default function CreatePostActions({
  isPending,
  handleImageSelect,
  selectedImages,
}: CreatePostActionsProps) {
  const navigate = useNavigate();

  return (
    <Box
      sx={{
        display: "flex",
        justifyContent: "space-between",
        flexDirection: { xs: "column", sm: "row" },
        gap: 2,
      }}
    >
      <SelectImagesInput
        selectedImagesCount={selectedImages.length}
        handleImageSelect={handleImageSelect}
      />
      <Box
        sx={{
          display: "flex",
          gap: 1,
          "& > *": { flex: { xs: 1, sm: "none" } },
        }}
      >
        <Button
          variant="outlined"
          onClick={() => navigate({ to: "/", search: { sort: "recent" } })}
          disabled={isPending}
        >
          Cancel
        </Button>
        <Button type="submit" variant="contained" disabled={isPending}>
          {isPending ? "Posting…" : "Post"}
        </Button>
      </Box>
    </Box>
  );
}
