import { PhotoCamera } from "@mui/icons-material";
import { Button } from "@mui/material";
import type React from "react";

import { MAX_IMAGES_COUNT } from "@/constants/posts";
import { PHOTO_TYPES } from "@/utils/photoFiles";

type SelectImagesInputProps = {
  selectedImagesCount: number;
  handleImageSelect: (event: React.ChangeEvent<HTMLInputElement>) => void;
  maxImages?: number;
};

export default function SelectImagesInput({
  selectedImagesCount,
  handleImageSelect,
  maxImages = MAX_IMAGES_COUNT,
}: SelectImagesInputProps) {
  const isMaxReached = selectedImagesCount >= maxImages;

  return (
    <Button
      variant="outlined"
      component="label"
      startIcon={<PhotoCamera />}
      disabled={isMaxReached}
    >
      {isMaxReached ? "Photo limit reached" : "Add photos"}
      <input
        type="file"
        style={{
          opacity: 0,
          position: "absolute",
          left: 0,
          top: 0,
          width: "100%",
          height: "100%",
        }}
        multiple
        accept={PHOTO_TYPES}
        onChange={handleImageSelect}
        disabled={isMaxReached}
      />
    </Button>
  );
}
