// Безопасно извлекает путь для возврата после входа из location.state.from.
// Принимаем только внутренние абсолютные пути: защита от open redirect
// (например, значений вида "//evil.com" или "/\evil.com").
export function resolveRedirectPath(from: unknown): string {
  if (typeof from !== 'object' || from === null) return '/';

  const { pathname, search, hash } = from as { pathname?: unknown; search?: unknown; hash?: unknown };

  if (typeof pathname !== 'string' || !pathname.startsWith('/')) return '/';
  if (/^\/[\\/]/.test(pathname)) return '/';
  if (pathname === '/login' || pathname === '/register') return '/';

  const safeSearch = typeof search === 'string' ? search : '';
  const safeHash = typeof hash === 'string' ? hash : '';

  return `${pathname}${safeSearch}${safeHash}`;
}