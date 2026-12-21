import { useEffect } from 'react';
import type { PropsWithChildren } from 'react';
import { authApi } from './auth.api';
import { authStore } from '../store/authStore';

export function AuthInitializer({ children }: PropsWithChildren) {
  useEffect(() => {
    let active = true;

    authApi.me()
      .then((user) => {
        if (active) authStore.setSession(user);
      })
      .catch(() => {
        if (active) authStore.clearSession();
      });

    return () => {
      active = false;
    };
  }, []);

  return children;
}
