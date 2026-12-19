const LOCK = "linkup-refresh";

const endListeners = new Set<() => void>();

/** Calls back when the API says that the session is over. */
export function onSessionEnd(listener: () => void) {
  endListeners.add(listener);
  return () => {
    endListeners.delete(listener);
  };
}

/**
 * The value of the readable session cookie, which the server changes with every
 * refresh. Undefined for visitors.
 */
export const readSession = () =>
  /(?:^|; )linkup_session=([^;]+)/.exec(document.cookie)?.[1];

async function requestRefresh(): Promise<boolean> {
  const send = () => fetch("/api/auth/refresh-token", { method: "POST" });
  // The connection may have dropped after the token was replaced. The API
  // accepts the old one for a little longer, so ask again right away.
  const response = await send().catch(send);
  if (response.ok) return true;
  // Only a refusal means "logged out"; a broken server or a rate limit doesn't.
  if (response.status === 401) return false;
  throw new Error(`Refreshing the session failed: ${response.status}`);
}

async function refreshOnce(usedSession: string | undefined) {
  const session = readSession();
  // A tab has refreshed after the request was sent.
  if (session && session !== usedSession) return true;

  const isLoggedIn = !!session && (await requestRefresh());
  if (!isLoggedIn) endListeners.forEach((listener) => listener());
  return isLoggedIn;
}

let refreshing: Promise<boolean> | null = null;

/**
 * Gets new session cookies. True when the user is still logged in, false when
 * the session is over; rejects when the server can't tell.
 *
 * Each refresh replaces the token, so there is one at a time across all tabs.
 * `usedSession` is what `readSession` returned when the refused request was
 * sent: if it has changed since, there is nothing left to do.
 */
export function refreshSession(
  usedSession: string | undefined,
): Promise<boolean> {
  const refresh = () => refreshOnce(usedSession);
  // Without https (a phone on the local network) browsers have no locks.
  const started: Promise<boolean> =
    refreshing ??
    (navigator.locks ? navigator.locks.request(LOCK, refresh) : refresh());
  refreshing = started;
  return started.finally(() => {
    if (refreshing === started) refreshing = null;
  });
}
