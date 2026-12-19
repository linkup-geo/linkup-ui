/**
 * The access token lives in memory only; the refresh token is an http-only
 * cookie. Axios, the router guards and React all read the token from here.
 */
const SESSION_FLAG = "linkup:has-session";

let accessToken: string | null = null;
const listeners = new Set<() => void>();

export const getAccessToken = () => accessToken;

export function setAccessToken(token: string | null) {
  rememberSession(token !== null);
  if (token === accessToken) return;
  accessToken = token;
  listeners.forEach((listener) => listener());
}

export function subscribeToAccessToken(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

/**
 * Whether this browser was logged in last time. It holds no secret; it only
 * tells the app if a session is worth waiting for before the first render.
 */
export function hadSession(): boolean {
  try {
    return localStorage.getItem(SESSION_FLAG) !== null;
  } catch {
    return false;
  }
}

/** For logging out, right before the page is loaded anew. */
export const forgetSession = () => rememberSession(false);

function rememberSession(isLoggedIn: boolean) {
  try {
    if (isLoggedIn) localStorage.setItem(SESSION_FLAG, "1");
    else localStorage.removeItem(SESSION_FLAG);
  } catch {
    // Storage can be blocked; the session check then runs in the background.
  }
}
