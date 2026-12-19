import { plural } from "./plural";
import { showError } from "./toasts";

const MAX_SIZE_MB = 10;

/** What the image storage accepts. Phones convert their own formats to these. */
export const PHOTO_TYPES = "image/jpeg,image/png,image/gif,image/webp";

/** The chosen files that can be uploaded; says so when some can't. */
export function keepUsablePhotos(files: File[]): File[] {
  const usable = files.filter(
    ({ type, size }) =>
      PHOTO_TYPES.split(",").includes(type) && size <= MAX_SIZE_MB * 1024 ** 2,
  );
  const skipped = files.length - usable.length;
  if (skipped > 0) {
    showError(
      `Skipped ${plural(skipped, "file")}: photos must be JPEG, PNG, GIF or WebP, up to ${MAX_SIZE_MB} MB`,
    );
  }
  return usable;
}
