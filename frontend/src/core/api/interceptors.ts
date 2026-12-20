import { env } from '../config/env';
import { authStore } from '../store/authStore';
import { ApiRequestError } from './errors';

const MAX_SERVER_MESSAGE_LENGTH = 200;

function isCrossOrigin(url: string): boolean {
  if (!env.isAbsoluteApiBaseUrl) return false;
  return new URL(url, window.location.href).origin !== window.location.origin;
}


export function requestInterceptor(init: RequestInit, url: string): RequestInit {
  const headers = new Headers(init.headers);
  if (!headers.has('Accept')) headers.set('Accept', 'application/json');

  return {
    ...init,
    headers,
    credentials: init.credentials ?? (isCrossOrigin(url) ? 'include' : 'same-origin'),
  };
}

const USER_MESSAGES: Record<number, string> = {
  400: 'Проверьте введённые данные.',
  401: 'Сессия истекла. Войдите снова.',
  403: 'Недостаточно прав для этого действия.',
  404: 'Запрошенные данные не найдены.',
  408: 'Сервер не ответил вовремя. Попробуйте ещё раз.',
  409: 'Данные были изменены. Обновите страницу и повторите действие.',
  413: 'Файл слишком большой.',
  422: 'Проверьте введённые данные.',
  429: 'Слишком много запросов. Попробуйте чуть позже.',
};

function getServerMessage(details: unknown): string | undefined {
  if (typeof details !== 'object' || details === null) return undefined;

  const candidate = 'message' in details && typeof details.message === 'string'
    ? details.message
    : 'detail' in details && typeof details.detail === 'string'
      ? details.detail
      : undefined;

  if (!candidate || candidate.length > MAX_SERVER_MESSAGE_LENGTH) return undefined;
  return candidate;
}

function toUserMessage(status: number, details: unknown): string {
  const serverMessage = getServerMessage(details);
  if ((status === 400 || status === 422) && serverMessage) return serverMessage;
  if (USER_MESSAGES[status]) return USER_MESSAGES[status];
  if (status >= 500) return 'Сервис временно недоступен. Попробуйте позже.';
  return 'Не удалось выполнить запрос.';
}

async function readErrorDetails(response: Response): Promise<unknown> {
  try {
    const text = await response.clone().text();
    return text ? (JSON.parse(text) as unknown) : undefined;
  } catch {
    return undefined;
  }
}

export async function responseInterceptor(response: Response): Promise<void> {
  if (response.ok) return;

  const details = await readErrorDetails(response);

  if (response.status === 401) {
    authStore.clearSession();
  }

  throw new ApiRequestError(toUserMessage(response.status, details), response.status, details);
}
