import { Box, Button } from "@mui/material";
import { useRouter } from "next/navigation";
import React from "react";

import SubmitButton from "@/components/common/SubmitButton";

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
  const router = useRouter();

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
          onClick={() => router.push("/")}
          disabled={isPending}
        >
          Cancel
        </Button>
        <SubmitButton disabled={isPending}>
          {isPending ? "Posting…" : "Post"}
        </SubmitButton>
      </Box>
    </Box>
  );
}
