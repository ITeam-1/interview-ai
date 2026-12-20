import { useSyncExternalStore } from 'react';

export type UserRole = 'user' | 'author' | 'admin';

export interface AuthUser {
  id: string;
  email: string;
  name: string;
  role: UserRole;
}

export type AuthStatus = 'unknown' | 'authenticated' | 'anonymous';

export interface AuthState {
  status: AuthStatus;
  user: AuthUser | null;
}

let authState: AuthState = { status: 'unknown', user: null };

const listeners = new Set<() => void>();

function subscribe(listener: () => void): () => void {
  listeners.add(listener);

  return () => {
    listeners.delete(listener);
  };
}

function getSnapshot(): AuthState {
  return authState;
}

function setAuthState(newState: AuthState): void {
  authState = newState;

  listeners.forEach((listener) => {
    listener();
  });
}

export const authStore = {
  getState: getSnapshot,

  setSession(user: AuthUser): void {
    setAuthState({ status: 'authenticated', user });
  },

  clearSession(): void {
    if (authState.status === 'anonymous') return;
    setAuthState({ status: 'anonymous', user: null });
  },

  subscribe,
};

export function useAuthStore(): AuthState {
  return useSyncExternalStore(subscribe, getSnapshot, getSnapshot);
}
