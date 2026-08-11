'use client';

import { createContext, useContext, useState, type ReactNode } from 'react';
import { API_URL } from '@/lib/api';
import {
  AUTH_COOKIE_MAX_AGE_SECONDS,
  AUTH_COOKIE_NAME,
  AUTH_USER_STORAGE_KEY,
} from '@/lib/auth-cookie';

export type UserRole = 'guest' | 'member' | 'admin';

export interface AuthUser {
  id: string;
  displayName: string;
  role: UserRole;
}

interface AuthContextValue {
  user: AuthUser | null;
  token: string | null;
  guestLogin: (displayName?: string) => Promise<AuthUser>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextValue | null>(null);

function setAuthCookie(token: string) {
  document.cookie = `${AUTH_COOKIE_NAME}=${token}; path=/; max-age=${AUTH_COOKIE_MAX_AGE_SECONDS}; samesite=lax`;
}

function clearAuthCookie() {
  document.cookie = `${AUTH_COOKIE_NAME}=; path=/; max-age=0`;
}

function readAuthCookie(): string | null {
  if (typeof document === 'undefined') return null;
  const match = document.cookie.match(new RegExp(`(?:^|; )${AUTH_COOKIE_NAME}=([^;]*)`));
  return match ? decodeURIComponent(match[1]) : null;
}

// Lazy initializers so the existing session (if any) is available on first
// client render, matching what proxy.ts already saw for this request.
function readInitialToken(): string | null {
  return readAuthCookie();
}

function readInitialUser(): AuthUser | null {
  if (typeof window === 'undefined') return null;
  const cachedUser = window.localStorage.getItem(AUTH_USER_STORAGE_KEY);
  return cachedUser ? (JSON.parse(cachedUser) as AuthUser) : null;
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(readInitialUser);
  const [token, setToken] = useState<string | null>(readInitialToken);

  const guestLogin = async (displayName?: string): Promise<AuthUser> => {
    const response = await fetch(`${API_URL}/auth/guest`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(displayName ? { displayName } : {}),
    });

    if (!response.ok) {
      throw new Error('Guest login failed');
    }

    const data = (await response.json()) as { accessToken: string; user: AuthUser };
    setAuthCookie(data.accessToken);
    window.localStorage.setItem(AUTH_USER_STORAGE_KEY, JSON.stringify(data.user));
    setToken(data.accessToken);
    setUser(data.user);
    return data.user;
  };

  const logout = () => {
    clearAuthCookie();
    window.localStorage.removeItem(AUTH_USER_STORAGE_KEY);
    setToken(null);
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, token, guestLogin, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return ctx;
}
