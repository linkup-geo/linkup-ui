const CLOUDINARY_UPLOAD =
  /^(https:\/\/res\.cloudinary\.com\/[^/]+\/image\/upload\/)/;

/**
 * A resized, auto-format copy of a Cloudinary image (e.g. WebP or AVIF at
 * `width` pixels). Other URLs are returned unchanged.
 */
export function sizedImageUrl(url: string, width: number): string {
  return url.replace(CLOUDINARY_UPLOAD, `$1w_${width},c_limit,f_auto,q_auto/`);
}
