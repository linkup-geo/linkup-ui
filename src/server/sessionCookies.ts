import "server-only";

/** The access token: sent with every request, hidden from scripts. */
export const ACCESS_COOKIE = "linkup_access";
/** The API's own cookie, limited to /api/auth. */
export const REFRESH_COOKIE = "linkup_refresh";
/**
 * Holds no secret: it only says that this browser was logged in. Its value
 * changes with every refresh, so tabs notice each other's.
 */
export const SESSION_COOKIE = "linkup_session";

// Browsers refuse Secure cookies on plain http, which local development uses.
const SECURE = process.env.NODE_ENV === "production" ? "; Secure" : "";
const ATTRIBUTES = `Path=/; SameSite=Lax${SECURE}`;

/** Stops using a token a little before the API would refuse it. */
const EXPIRY_MARGIN_S = 10;

export function accessCookie(token: string) {
  const payload = Buffer.from(token.split(".")[1], "base64url").toString();
  const { exp } = JSON.parse(payload) as { exp: number };
  const age = Math.floor(exp - Date.now() / 1000) - EXPIRY_MARGIN_S;
  return `${ACCESS_COOKIE}=${token}; Max-Age=${Math.max(0, age)}; HttpOnly; ${ATTRIBUTES}`;
}

export const endedSessionCookies = () => [
  `${ACCESS_COOKIE}=; Max-Age=0; HttpOnly; ${ATTRIBUTES}`,
  `${SESSION_COOKIE}=; Max-Age=0; ${ATTRIBUTES}`,
];

/**
 * A cookie from the API, made ours: the browser only talks to this site, so it
 * needn't be sent from others. A new refresh token also renews the hint, which
 * lives exactly as long.
 */
export function adoptApiCookie(cookie: string): string[] {
  if (!cookie.startsWith(`${REFRESH_COOKIE}=`)) return [cookie];

  let own = cookie.replace(/samesite=none/i, "SameSite=Lax");
  if (!SECURE) own = own.replace(/;\s*secure/i, "");

  const isSet = !cookie.startsWith(`${REFRESH_COOKIE}=;`);
  const expires = /expires=([^;]+)/i.exec(cookie)?.[1];
  return isSet && expires
    ? [
        own,
        `${SESSION_COOKIE}=${Date.now()}; Expires=${expires}; ${ATTRIBUTES}`,
      ]
    : [own];
}
