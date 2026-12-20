const DEFAULT_API_BASE_URL = '/api';

const rawApiBaseUrl = (import.meta.env.VITE_API_BASE_URL ?? '').trim();
const apiBaseUrl = (rawApiBaseUrl || DEFAULT_API_BASE_URL).replace(/\/+$/, '');

if (import.meta.env.PROD && /^http:\/\//i.test(apiBaseUrl)) {
  throw new Error('VITE_API_BASE_URL должен использовать https:// в production-сборке.');
}

export const env = {
  apiBaseUrl,
  isAbsoluteApiBaseUrl: /^https?:\/\//i.test(apiBaseUrl),
} as const;
