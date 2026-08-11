export const AUTH_COOKIE_NAME = 'ablespace_token';
export const AUTH_USER_STORAGE_KEY = 'ablespace-auth-user';
export const AUTH_COOKIE_MAX_AGE_SECONDS = 60 * 60 * 24 * 7; // 7 days, matches API token expiry

/**
 * Decodes a JWT payload without verifying its signature. This is only safe for
 * reading non-sensitive claims (like `exp`) to drive UX redirects - the API's
 * JwtAuthGuard is the actual security boundary, not this check.
 */
export function decodeJwtPayload(token: string): { exp?: number } | null {
  try {
    const [, payload] = token.split('.');
    if (!payload) return null;
    const json = atob(payload.replace(/-/g, '+').replace(/_/g, '/'));
    return JSON.parse(json) as { exp?: number };
  } catch {
    return null;
  }
}

export function isTokenExpired(token: string): boolean {
  const payload = decodeJwtPayload(token);
  if (!payload?.exp) return true;
  return payload.exp * 1000 <= Date.now();
}
