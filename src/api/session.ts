import { refreshAccessToken } from "./refresh";
import { getAccessToken, setAccessToken } from "./token";

let check: Promise<string | null> | null = null;

/**
 * Restores the session from the refresh cookie, once per page load. Rejects
 * when the server can't be reached; the next call then tries again.
 */
export function restoreSession(): Promise<string | null> {
  check ??= refreshAccessToken().then(
    (token) => {
      // Someone may have logged in while this was running; keep their token.
      if (token || !getAccessToken()) setAccessToken(token);
      return getAccessToken();
    },
    (error) => {
      check = null;
      throw error;
    },
  );
  return check;
}
