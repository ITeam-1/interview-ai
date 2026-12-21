import { Link, Navigate, Outlet, useLocation } from 'react-router';
import { useTheme } from '../app/providers/useTheme';
import { useAuth } from '../core/auth/useAuth';
import { resolveRedirectPath } from '../core/auth/redirect';
import { Loader } from '../ui';
import './layout.css';
import '../features/auth/auth.css';

export function AuthLayout() {
  const { theme, toggleTheme } = useTheme();
  const { isLoading, isAuthenticated } = useAuth();
  const location = useLocation();

  if (isLoading) return <Loader fullScreen label="Проверяем сессию..." />;

  // Единая точка редиректа после входа: страницы логина/регистрации только сохраняют сессию,
  // а возврат на исходный маршрут (location.state.from) выполняется здесь детерминированно.
  if (isAuthenticated) {
    const from = (location.state as { from?: unknown } | null)?.from;
    return <Navigate to={resolveRedirectPath(from)} replace />;
  }

  return (
    <div className="auth-shell">
      <Link className="brand auth-brand" to="/login" aria-label="InterviewAI">
        <span className="brand-mark">IA</span><span>InterviewAI</span>
      </Link>
      <button className="theme-toggle auth-theme-toggle" type="button" onClick={toggleTheme}>
        {theme === 'light' ? 'Тёмная тема' : 'Светлая тема'}
      </button>
      <main className="auth-main"><Outlet /></main>
      <footer className="auth-footer">© 2026 InterviewAI · Безопасная подготовка</footer>
    </div>
  );
}