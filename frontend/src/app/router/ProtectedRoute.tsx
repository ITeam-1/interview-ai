
import { Navigate, Outlet } from 'react-router';

type ProtectedRouteProps = {
  isAuthenticated: boolean;
  redirectTo: string;
};

export function ProtectedRoute({
  isAuthenticated,
  redirectTo,
}: ProtectedRouteProps) {
  if (!isAuthenticated) {
    return <Navigate to={redirectTo} replace />;
  }

  return <Outlet />;
}
