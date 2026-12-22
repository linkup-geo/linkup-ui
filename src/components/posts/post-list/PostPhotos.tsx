import "react-photo-view/dist/react-photo-view.css";

import { Box } from "@mui/material";
import { PhotoProvider, PhotoView } from "react-photo-view";

import type { PostPhoto } from "@/types/post";
import { sizedImageUrl } from "@/utils/images";

/** Photos open full size in a viewer; the feed loads small copies. */
export default function PostPhotos({ photos }: { photos: PostPhoto[] }) {
  const single = photos.length === 1;

  return (
    <PhotoProvider>
      <Box
        sx={{
          display: "flex",
          gap: 0.5,
          overflowX: "auto",
          // A row of photos runs on to the card's edge.
          ...(!single && {
            mr: { xs: -2, sm: -3 },
            pr: { xs: 2, sm: 3 },
          }),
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
                borderRadius: 1,
                bgcolor: "action.hover",
                ...(single
                  ? {
                      maxWidth: "100%",
                      maxHeight: { xs: 400, sm: 480 },
                      objectFit: "contain",
                    }
                  : {
                      width: { xs: 200, sm: 250 },
                      height: { xs: 200, sm: 250 },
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
