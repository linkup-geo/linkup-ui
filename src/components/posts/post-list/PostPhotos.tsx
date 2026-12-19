import "react-photo-view/dist/react-photo-view.css";

import { Box } from "@mui/material";
import { useState } from "react";
import { PhotoProvider, PhotoView } from "react-photo-view";

import type { PostPhoto } from "@/types/post";
import { sizedImageUrl } from "@/utils/images";

const MAX_HEIGHT = { xs: 400, sm: 480 };

/** Large enough to zoom in, and far smaller than the original. */
const viewerUrl = (photo: PostPhoto) => sizedImageUrl(photo.url, 2000);

/** Photos open large in a viewer; the feed loads small copies. */
export default function PostPhotos({
  photos,
  isPriority = false,
}: {
  photos: PostPhoto[];
  /** Load the first photo right away: it is likely the first thing seen. */
  isPriority?: boolean;
}) {
  const single = photos.length === 1;
  const knownRatio =
    single && photos[0].width && photos[0].height
      ? photos[0].width / photos[0].height
      : null;
  // Old photos have no size: hold a typical shape until one loads.
  const [isLoaded, setIsLoaded] = useState(false);

  // A photo may have loaded before the page's scripts did. The check is on the
  // row because PhotoView replaces the photo's own ref.
  const checkLoaded = (row: HTMLElement | null) => {
    const image = row?.querySelector("img");
    if (image?.complete && image.naturalWidth) setIsLoaded(true);
  };

  return (
    <PhotoProvider>
      <Box
        ref={checkLoaded}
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
          <PhotoView key={photo.id} src={viewerUrl(photo)}>
            <Box
              component="img"
              src={sizedImageUrl(photo.url, single ? 800 : 400)}
              srcSet={(single ? [400, 800, 1200] : [250, 500])
                .map((w) => `${sizedImageUrl(photo.url, w)} ${w}w`)
                .join(", ")}
              sizes={
                single
                  ? "(min-width: 640px) 542px, calc(100vw - 80px)"
                  : "250px"
              }
              alt={`Photo ${index + 1} of ${photos.length}`}
              loading={isPriority && index === 0 ? "eager" : "lazy"}
              fetchPriority={isPriority && index === 0 ? "high" : "auto"}
              decoding="async"
              onLoad={() => setIsLoaded(true)}
              sx={{
                flexShrink: 0,
                display: "block",
                cursor: "zoom-in",
                borderRadius: 1,
                bgcolor: "action.hover",
                ...(single
                  ? {
                      ...(knownRatio
                        ? {
                            width: {
                              xs: `min(100%, ${MAX_HEIGHT.xs * knownRatio}px)`,
                              sm: `min(100%, ${MAX_HEIGHT.sm * knownRatio}px)`,
                            },
                            aspectRatio: knownRatio,
                          }
                        : !isLoaded && { width: "100%", aspectRatio: "4 / 3" }),
                      maxWidth: "100%",
                      maxHeight: MAX_HEIGHT,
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
