import "yet-another-react-lightbox/styles.css";
import "yet-another-react-lightbox/plugins/counter.css";

import ChevronLeft from "@mui/icons-material/ChevronLeft";
import ChevronRight from "@mui/icons-material/ChevronRight";
import Close from "@mui/icons-material/Close";
import ZoomIn from "@mui/icons-material/ZoomIn";
import ZoomOut from "@mui/icons-material/ZoomOut";
import { styled } from "@mui/material/styles";
import { useMemo } from "react";
import Lightbox from "yet-another-react-lightbox";
import Counter from "yet-another-react-lightbox/plugins/counter";
import Zoom from "yet-another-react-lightbox/plugins/zoom";

import { RADIUS } from "@/theme";
import type { PostPhoto } from "@/types/post";
import { sizedImageUrl } from "@/utils/images";

/** Large enough to zoom in, and far smaller than the original. */
const VIEWER_WIDTH = 2000;

const ZOOM = {
  scrollToZoom: true,
  // A notch of a mouse wheel zooms by a third; by default it doubles. Much
  // higher values ignore the small steps of a touchpad.
  wheelZoomDistanceFactor: 300,
  maxZoomPixelRatio: 2,
};

/** Dark circles keep the buttons visible on bright photos. */
const Viewer = styled(Lightbox)({
  "--yarl__color_backdrop": "rgba(0, 0, 0, 0.88)",
  "--yarl__color_button": "#fff",
  "--yarl__button_filter": "none",
  "--yarl__icon_size": "24px",
  "& .yarl__toolbar": { gap: 8 },
  "& .yarl__button, & .yarl__counter": {
    backgroundColor: "rgba(0, 0, 0, 0.6)",
    borderRadius: RADIUS.pill,
  },
  "& .yarl__button": {
    padding: 8,
    "&:focus-visible": { outline: "2px solid #fff", outlineOffset: 2 },
    "@media (hover: hover)": {
      "&:hover:not(:disabled)": { backgroundColor: "rgba(0, 0, 0, 0.85)" },
    },
  },
  "& .yarl__navigation_prev": { left: 8 },
  "& .yarl__navigation_next": { right: 8 },
  "& .yarl__counter": { padding: "8px 16px", filter: "none" },
});

const ICONS = {
  iconPrev: () => <ChevronLeft />,
  iconNext: () => <ChevronRight />,
  iconClose: () => <Close />,
  iconZoomIn: () => <ZoomIn />,
  iconZoomOut: () => <ZoomOut />,
};

const noButton = () => null;

type PhotoViewerProps = {
  photos: PostPhoto[];
  /** The photo to start with. */
  index: number;
  onClose: () => void;
};

/** A post's photos over the whole window, with zoom. */
export default function PhotoViewer({
  photos,
  index,
  onClose,
}: PhotoViewerProps) {
  const slides = useMemo(
    () =>
      photos.map((photo, i) => ({
        src: sizedImageUrl(photo.url, VIEWER_WIDTH),
        alt: `Photo ${i + 1} of ${photos.length}`,
      })),
    [photos],
  );

  const single = photos.length === 1;

  return (
    <Viewer
      open
      close={onClose}
      index={index}
      slides={slides}
      plugins={single ? [Zoom] : [Zoom, Counter]}
      zoom={ZOOM}
      carousel={{ finite: true }}
      controller={{ closeOnBackdropClick: true, closeOnPullDown: true }}
      render={{
        ...ICONS,
        ...(single && { buttonPrev: noButton, buttonNext: noButton }),
      }}
    />
  );
}
