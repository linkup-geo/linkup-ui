import "server-only";

/** Tells the layout the nonce for our own inline script. */
export const NONCE_HEADER = "x-nonce";

const isDev = process.env.NODE_ENV === "development";

/**
 * Which addresses a page may use. Only scripts with this request's nonce run,
 * so text that someone slips into a page can't act for the reader.
 */
export const contentSecurityPolicy = (nonce: string) =>
  [
    "default-src 'self'",
    // React's development tools need eval.
    `script-src 'self' 'nonce-${nonce}' 'strict-dynamic'${isDev ? " 'unsafe-eval'" : ""}`,
    // Emotion and the photo viewer write styles while the page runs.
    "style-src 'self' 'unsafe-inline'",
    "img-src 'self' blob: data: https://res.cloudinary.com https://tile.openstreetmap.org",
    "connect-src 'self' https://api.cloudinary.com",
    "object-src 'none'",
    "base-uri 'self'",
    "form-action 'self'",
    "frame-ancestors 'none'",
  ].join("; ");
