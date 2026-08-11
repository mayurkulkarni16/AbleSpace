import { NextResponse, type NextRequest } from 'next/server';
import { AUTH_COOKIE_NAME, isTokenExpired } from '@/lib/auth-cookie';

const PUBLIC_PATHS = ['/login'];

// UX-only redirect guard. The API's JwtAuthGuard is the real security boundary.
export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const rawToken = request.cookies.get(AUTH_COOKIE_NAME)?.value;
  const token = rawToken && !isTokenExpired(rawToken) ? rawToken : undefined;
  const isPublicPath = PUBLIC_PATHS.some(
    (path) => pathname === path || pathname.startsWith(`${path}/`),
  );

  if (!token && !isPublicPath) {
    const loginUrl = new URL('/login', request.url);
    return NextResponse.redirect(loginUrl);
  }

  if (token && isPublicPath) {
    return NextResponse.redirect(new URL('/', request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/((?!_next/static|_next/image|favicon.ico).*)'],
};
