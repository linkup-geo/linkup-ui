import "react-photo-view/dist/react-photo-view.css";

import { Box } from "@mui/material";
import { PhotoProvider, PhotoView } from "react-photo-view";

import type { PostPhoto } from "@/types/post";
import { sizedImageUrl } from "@/utils/images";

/** Photos open full size in a viewer; the feed loads small copies. */
export default function PostPhotos({ photos }: { photos: PostPhoto[] }) {
  if (photos.length === 0) return null;
  const single = photos.length === 1;

  return (
    <PhotoProvider>
      <Box
        sx={{
          display: "flex",
          gap: 0.5,
          overflowX: "auto",
          scrollbarWidth: "none",
          "&::-webkit-scrollbar": { display: "none" },
        }}
      >
        {photos.map((photo, index) => (
          <PhotoView key={photo.id} src={photo.url}>
            <Box
              component="img"
              src={sizedImageUrl(photo.url, single ? 800 : 400)}
              alt={`Photo ${index + 1} of ${photos.length}`}
              loading="lazy"
              decoding="async"
              sx={{
                flexShrink: 0,
                display: "block",
                cursor: "zoom-in",
                borderRadius: 1.5,
                bgcolor: "action.hover",
                ...(single
                  ? {
                      maxWidth: "100%",
                      maxHeight: { xs: 280, sm: 360 },
                      objectFit: "contain",
                    }
                  : {
                      width: { xs: 160, sm: 200 },
                      height: { xs: 160, sm: 200 },
                      objectFit: "cover",
                    }),
              }}
            />
          </PhotoView>
        ))}
      </Box>
    </PhotoProvider>
  );
}
