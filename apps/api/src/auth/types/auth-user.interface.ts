export type UserRole = 'guest' | 'member' | 'admin';

/** Shape of the payload embedded in issued JWTs. */
export interface JwtPayload {
  sub: string;
  displayName: string;
  role: UserRole;
}

/** The authenticated user attached to `request.user` after JWT validation. */
export interface AuthenticatedUser {
  id: string;
  displayName: string;
  role: UserRole;
}
