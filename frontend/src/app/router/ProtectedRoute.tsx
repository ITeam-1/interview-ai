import { Navigate, Outlet, useLocation } from 'react-router';

import { useAuth } from '../../core/auth/useAuth';
import type { UserRole } from '../../core/store/authStore';
import { Loader } from '../../ui';

interface ProtectedRouteProps {
  redirectTo?: string;
  roles?: UserRole[];
}

export function ProtectedRoute({ redirectTo = '/login', roles }: ProtectedRouteProps) {
  const { isLoading, isAuthenticated, user } = useAuth();
  const location = useLocation();

  if (isLoading) {
    return <Loader fullScreen label="Проверяем сессию..." />;
  }

  if (!isAuthenticated || !user) {
    return <Navigate to={redirectTo} replace state={{ from: location }} />;
  }

  if (roles && !roles.includes(user.role)) {
    return <Navigate to="/" replace />;
  }

  return <Outlet />;
}
