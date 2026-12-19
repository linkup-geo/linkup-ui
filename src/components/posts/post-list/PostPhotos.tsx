import { Box } from "@mui/material";
import dynamic from "next/dynamic";
import { useState } from "react";

import type { PostPhoto } from "@/types/post";
import { sizedImageUrl } from "@/utils/images";

// Loaded with the first photo that someone opens.
const PhotoViewer = dynamic(() => import("./PhotoViewer"), { ssr: false });

const MAX_HEIGHT = { xs: 400, sm: 480 };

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
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <>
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
          <Box
            key={photo.id}
            component="img"
            onClick={() => setOpenIndex(index)}
            src={sizedImageUrl(photo.url, single ? 800 : 400)}
            srcSet={(single ? [400, 800, 1200] : [250, 500])
              .map((w) => `${sizedImageUrl(photo.url, w)} ${w}w`)
              .join(", ")}
            sizes={
              single ? "(min-width: 640px) 542px, calc(100vw - 80px)" : "250px"
            }
            alt={`Photo ${index + 1} of ${photos.length}`}
            loading={isPriority && index === 0 ? "eager" : "lazy"}
            fetchPriority={isPriority && index === 0 ? "high" : "auto"}
            decoding="async"
            onLoad={() => setIsLoaded(true)}
            // It may have loaded before the page's scripts did.
            ref={(image: HTMLImageElement | null) => {
              if (image?.complete && image.naturalWidth) setIsLoaded(true);
            }}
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
        ))}
      </Box>
      {openIndex !== null && (
        <PhotoViewer
          photos={photos}
          index={openIndex}
          onClose={() => setOpenIndex(null)}
        />
      )}
    </>
  );
}
