import { useSyncExternalStore } from 'react';

interface AuthState {
  isAuthenticated: boolean;
}

let authState: AuthState = {
  isAuthenticated: false,
};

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

  setAuthenticated(isAuthenticated: boolean): void {
    setAuthState({ isAuthenticated });
  },

  reset(): void {
    setAuthState({ isAuthenticated: false });
  },

  subscribe,
};

export function useAuthStore(): AuthState {
  return useSyncExternalStore(subscribe, getSnapshot);
}
