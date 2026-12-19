import "yet-another-react-lightbox/styles.css";

import { useMemo } from "react";
import Lightbox from "yet-another-react-lightbox";
import Zoom from "yet-another-react-lightbox/plugins/zoom";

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

  return (
    <Lightbox
      open
      close={onClose}
      index={index}
      slides={slides}
      plugins={[Zoom]}
      zoom={ZOOM}
      carousel={{ finite: true }}
      controller={{ closeOnBackdropClick: true, closeOnPullDown: true }}
      render={
        photos.length === 1
          ? { buttonPrev: noButton, buttonNext: noButton }
          : undefined
      }
    />
  );
}
