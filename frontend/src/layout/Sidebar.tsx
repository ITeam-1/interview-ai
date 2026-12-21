import { NavLink, useNavigate } from 'react-router';
import { useAuth } from '../core/auth/useAuth';
import { authApi } from '../core/auth/auth.api';
import { useTheme } from '../app/providers/useTheme';
import { uiStore, useUIStore } from '../core/store/uiStore';
import { useToast } from '../ui';

const MOBILE_QUERY = '(max-width: 760px)';

const navigation = [
  { to: '/', label: 'Главная', icon: '⌂', end: true },
  { to: '/interviews', label: 'Собеседования', icon: '◉' },
  { to: '/questions', label: 'База вопросов', icon: '▤' },
  { to: '/progress', label: 'Прогресс', icon: '◷' },
  { to: '/profile', label: 'Профиль', icon: '♙' },
];

// Меню закрывается после перехода только на мобильных: на десктопе свёрнутое состояние
// задаёт пользователь кнопкой, а переход по ссылке его не должен менять.
function closeSidebarOnMobile() {
  if (window.matchMedia(MOBILE_QUERY).matches) uiStore.setSidebarOpen(false);
}

export function Sidebar() {
  const { user, clearSession } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const { isSidebarOpen } = useUIStore();
  const navigate = useNavigate();
  const { showToast } = useToast();

  async function handleLogout() {
    try {
      await authApi.logout();
    } catch {
      showToast('Не удалось завершить серверную сессию. Локальный выход выполнен.', 'warning');
    } finally {
      clearSession();
      closeSidebarOnMobile();
      navigate('/login', { replace: true });
    }
  }

  return (
    <aside className={`sidebar ${isSidebarOpen ? 'sidebar--open' : 'sidebar--closed'}`}>
      <div className="sidebar-top">
        <NavLink className="brand" to="/" onClick={closeSidebarOnMobile}>
          <span className="brand-mark">IA</span><span>InterviewAI</span>
        </NavLink>
        <button className="sidebar-collapse icon-button" type="button" onClick={() => uiStore.toggleSidebar()} aria-label="Свернуть меню">‹</button>
      </div>

      <nav className="sidebar-nav" aria-label="Основная навигация">
        {navigation.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            end={item.end}
            onClick={closeSidebarOnMobile}
            className={({ isActive }) => `nav-link ${isActive ? 'nav-link--active' : ''}`}
          >
            <span className="nav-icon" aria-hidden="true">{item.icon}</span>
            <span>{item.label}</span>
          </NavLink>
        ))}
      </nav>

      <div className="sidebar-bottom">
        <NavLink className="sidebar-user" to="/profile" onClick={closeSidebarOnMobile}>
          <span className="avatar">{(user?.name || 'U').slice(0, 1).toUpperCase()}</span>
          <span className="sidebar-user-copy">
            <strong>{user?.name || 'Пользователь'}</strong>
            <small>Личный кабинет</small>
          </span>
        </NavLink>
        <button className="sidebar-action" type="button" onClick={toggleTheme}>
          <span>{theme === 'light' ? '◐' : '☼'}</span>
          {theme === 'light' ? 'Тёмная тема' : 'Светлая тема'}
        </button>
        <button className="sidebar-action sidebar-logout" type="button" onClick={handleLogout}>
          <span>↪</span> Выйти
        </button>
      </div>
    </aside>
  );
}
