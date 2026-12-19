const REFRESHED_AT = "linkup:refreshed-at";
const LOCK = "linkup-refresh";

const endListeners = new Set<() => void>();

/** Calls back when the API says that the session is over. */
export function onSessionEnd(listener: () => void) {
  endListeners.add(listener);
  return () => {
    endListeners.delete(listener);
  };
}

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

function readLastRefresh() {
  try {
    return Number(localStorage.getItem(REFRESHED_AT));
  } catch {
    return 0; // Storage can be blocked; tabs then refresh one after another.
  }
}

function rememberRefresh() {
  try {
    localStorage.setItem(REFRESHED_AT, String(Date.now()));
  } catch {
    // See above.
  }
}

async function refreshOnce(since: number) {
  if (readLastRefresh() >= since) return true;
  const isLoggedIn = await requestRefresh();
  if (isLoggedIn) rememberRefresh();
  else endListeners.forEach((listener) => listener());
  return isLoggedIn;
}

let refreshing: Promise<boolean> | null = null;

/**
 * Gets new session cookies. True when the user is still logged in, false when
 * the session is over; rejects when the server can't tell.
 *
 * Each refresh replaces the token, so there is one at a time across all tabs.
 * `since` is when the refused request was sent: if a tab has refreshed after
 * that, there is nothing left to do.
 */
export function refreshSession(since: number): Promise<boolean> {
  // Without https (a phone on the local network) browsers have no locks.
  refreshing ??= (
    navigator.locks
      ? navigator.locks.request(LOCK, () => refreshOnce(since))
      : refreshOnce(since)
  ).finally(() => {
    refreshing = null;
  }) as Promise<boolean>;
  return refreshing;
}
