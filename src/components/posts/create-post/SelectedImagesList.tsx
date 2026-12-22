import { Close } from "@mui/icons-material";
import { Box, IconButton, Typography } from "@mui/material";
import { useEffect, useState } from "react";

import { MAX_IMAGES_COUNT } from "@/constants/posts";
import type { PostPhoto } from "@/types/post";

type SelectedImagesProps = {
  selectedImages: File[];
  existingImages?: PostPhoto[];
  handleRemoveSelectedImage: (index: number) => void;
  handleRemoveExistingImage?: (publicId: string) => void;
};

export default function SelectedImagesList({
  selectedImages,
  existingImages = [],
  handleRemoveSelectedImage,
  handleRemoveExistingImage,
}: SelectedImagesProps) {
  const totalImages = selectedImages.length + existingImages.length;
  if (totalImages === 0) return null;

  return (
    <Box sx={{ mb: 2 }}>
      <Typography variant="subtitle2" sx={{ mb: 1 }}>
        Photos ({totalImages}/{MAX_IMAGES_COUNT})
      </Typography>
      <Box sx={{ display: "flex", gap: 1, flexWrap: "wrap" }}>
        {existingImages.map((photo, index) => (
          <Thumbnail
            key={photo.id}
            src={photo.url}
            alt={`Photo ${index + 1}`}
            onRemove={() => handleRemoveExistingImage?.(photo.publicId)}
          />
        ))}
        {selectedImages.map((file, index) => (
          <FileThumbnail
            key={`${file.name}-${file.lastModified}-${index}`}
            file={file}
            alt={`New photo ${index + 1}`}
            onRemove={() => handleRemoveSelectedImage(index)}
          />
        ))}
      </Box>
    </Box>
  );
}

/** Previews a local file, releasing its object URL when it goes away. */
function FileThumbnail({
  file,
  ...props
}: { file: File } & Omit<ThumbnailProps, "src">) {
  const [src, setSrc] = useState<string>();

  useEffect(() => {
    const url = URL.createObjectURL(file);
    // eslint-disable-next-line react-hooks/set-state-in-effect -- the URL must be created and revoked together
    setSrc(url);
    return () => URL.revokeObjectURL(url);
  }, [file]);

  return src ? <Thumbnail src={src} {...props} /> : null;
}

type ThumbnailProps = {
  src: string;
  alt: string;
  onRemove: () => void;
};

function Thumbnail({ src, alt, onRemove }: ThumbnailProps) {
  return (
    <Box
      sx={{
        position: "relative",
        width: 96,
        height: 96,
        borderRadius: 1,
        overflow: "hidden",
        border: 1,
        borderColor: "divider",
      }}
    >
      <Box
        component="img"
        src={src}
        alt={alt}
        sx={{ width: "100%", height: "100%", objectFit: "cover" }}
      />
      <IconButton
        size="small"
        aria-label={`Remove ${alt.toLowerCase()}`}
        onClick={onRemove}
        sx={{
          position: "absolute",
          top: 2,
          right: 2,
          bgcolor: "rgba(0, 0, 0, 0.6)",
          color: "common.white",
          "&:hover": { bgcolor: "rgba(0, 0, 0, 0.8)" },
        }}
      >
        <Close fontSize="small" />
      </IconButton>
    </Box>
  );
}
