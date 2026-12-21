const DEFAULT_API_BASE_URL = '/api';

const rawApiBaseUrl = (import.meta.env.VITE_API_BASE_URL ?? '').trim();
const apiBaseUrl = (rawApiBaseUrl || DEFAULT_API_BASE_URL).replace(/\/+$/, '');

if (import.meta.env.PROD && /^http:\/\//i.test(apiBaseUrl)) {
  throw new Error('VITE_API_BASE_URL должен использовать https:// в production-сборке.');
}

export const env = {
  apiBaseUrl,
  isAbsoluteApiBaseUrl: /^https?:\/\//i.test(apiBaseUrl),
  // Демо-режим включён по умолчанию в dev. Для реального API задайте VITE_USE_MOCK_DATA=false.
  useMockData: !import.meta.env.PROD && import.meta.env.VITE_USE_MOCK_DATA !== 'false',
} as const;
