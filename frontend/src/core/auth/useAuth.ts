import { authStore, useAuthStore } from '../store/authStore';

export function useAuth() {
  const { isAuthenticated } = useAuthStore();

  return {
    isAuthenticated,

    login(): void {
      authStore.setAuthenticated(true);
    },

    logout(): void {
      authStore.reset();
    },
  };
}
