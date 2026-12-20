import { authStore, useAuthStore, type UserRole } from '../store/authStore';

export function useAuth() {
  const { status, user } = useAuthStore();

  return {
    status,
    user,
    isLoading: status === 'unknown',
    isAuthenticated: status === 'authenticated',
    hasRole(...roles: UserRole[]): boolean {
      return user !== null && roles.includes(user.role);
    },
    setSession: authStore.setSession,
    clearSession: authStore.clearSession,
  };
}
