import { Box, Button } from "@mui/material";
import { useRouter } from "next/navigation";
import type React from "react";

import SubmitButton from "@/components/common/SubmitButton";
import { MAX_IMAGES_COUNT } from "@/constants/posts";
import { postHref } from "@/utils/links";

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
  const router = useRouter();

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
          gap: 1,
          "& > *": { flex: { xs: 1, sm: "none" } },
        }}
      >
        <Button
          variant="outlined"
          color="error"
          onClick={handleDeletePost}
          disabled={isDeletePending || isEditPending}
        >
          {isDeletePending ? "Deleting…" : "Delete"}
        </Button>
        <Button
          variant="outlined"
          onClick={() => router.push(postHref(postId))}
          disabled={isEditPending || isDeletePending}
        >
          Cancel
        </Button>
        <SubmitButton disabled={isEditPending || isDeletePending}>
          {isEditPending ? "Saving…" : "Save"}
        </SubmitButton>
      </Box>
    </Box>
  );
}
