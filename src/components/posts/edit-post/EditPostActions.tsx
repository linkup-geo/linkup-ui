import { Delete, Save } from "@mui/icons-material";
import { Box, Button } from "@mui/material";
import { useNavigate } from "@tanstack/react-router";
import type React from "react";

import { MAX_IMAGES_COUNT } from "@/constants/posts";

import SelectImagesInput from "../create-post/SelectImagesInput";

type EditPostActionsProps = {
  postId: string;
  isEditPending: boolean;
  isDeletePending: boolean;
  handleImageSelect: (event: React.ChangeEvent<HTMLInputElement>) => void;
  handleDeletePost: () => void;
  availableImagesCount: number;
};

export default function EditPostActions({
  postId,
  isEditPending,
  isDeletePending,
  handleImageSelect,
  handleDeletePost,
  availableImagesCount,
}: EditPostActionsProps) {
  const navigate = useNavigate();

  const totalImagesCount = MAX_IMAGES_COUNT - availableImagesCount;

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
        selectedImagesCount={totalImagesCount}
        handleImageSelect={handleImageSelect}
      />

      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          gap: { xs: 0.5, sm: 1 },
        }}
      >
        <Button
          variant="outlined"
          color="error"
          onClick={handleDeletePost}
          disabled={isDeletePending || isEditPending}
          startIcon={<Delete />}
        >
          {isDeletePending ? "Deleting..." : "Delete"}
        </Button>
        <Button
          variant="outlined"
          onClick={() => navigate({ to: "/posts/$postId", params: { postId } })}
          disabled={isEditPending || isDeletePending}
        >
          Cancel
        </Button>
        <Button
          type="submit"
          variant="contained"
          disabled={isEditPending || isDeletePending}
          startIcon={<Save />}
        >
          {isEditPending ? "Updating..." : "Update"}
        </Button>
      </Box>
    </Box>
  );
}
