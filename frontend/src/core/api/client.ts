import { env } from '../config/env';
import { ApiRequestError } from './errors';
import { requestInterceptor, responseInterceptor } from './interceptors';

export const DEFAULT_TIMEOUT_MS = 15_000;

export interface ApiRequestOptions extends Omit<RequestInit, 'body'> {
  body?: BodyInit | null;
  json?: unknown;
  timeoutMs?: number;
}

function buildRequestUrl(endpoint: string): string {
  if (/^[a-z][a-z\d+.-]*:/i.test(endpoint) || endpoint.startsWith('//')) {
    throw new Error('apiRequest принимает только относительный endpoint');
  }

  const segments = endpoint.replace(/^\/+/, '').split('/');
  if (segments.some((segment) => segment === '.' || segment === '..')) {
    throw new Error('Недопустимый endpoint');
  }

  return `${env.apiBaseUrl}/${segments.join('/')}`;
}

async function parseBody<T>(response: Response): Promise<T> {
  let raw: string;
  try {
    raw = await response.text();
  } catch {
    throw new ApiRequestError('Не удалось прочитать ответ сервера', response.status);
  }

  if (raw.length === 0) return undefined as T;

  const contentType = response.headers.get('content-type') ?? '';

  if (contentType.includes('application/json') || contentType.includes('+json')) {
    try {
      return JSON.parse(raw) as T;
    } catch {
      throw new ApiRequestError('Сервер вернул некорректный JSON', response.status);
    }
  }

  if (contentType.startsWith('text/plain')) {
    return raw as T;
  }

  throw new ApiRequestError('Неожиданный формат ответа сервера', response.status);
}

export async function apiRequest<T>(
  endpoint: string,
  options: ApiRequestOptions = {},
): Promise<T> {
  const { json, body, timeoutMs = DEFAULT_TIMEOUT_MS, signal: callerSignal, ...init } = options;

  if (json !== undefined && body !== undefined) {
    throw new Error('Передайте либо json, либо body, но не оба сразу');
  }

  const url = buildRequestUrl(endpoint);
  const controller = new AbortController();
  let timedOut = false;

  const timer = window.setTimeout(() => {
    timedOut = true;
    controller.abort();
  }, timeoutMs);

  const forwardAbort = () => controller.abort(callerSignal?.reason);
  if (callerSignal?.aborted) {
    forwardAbort();
  } else {
    callerSignal?.addEventListener('abort', forwardAbort, { once: true });
  }

  try {
    const headers = new Headers(init.headers);
    if (json !== undefined && !headers.has('Content-Type')) {
      headers.set('Content-Type', 'application/json');
    }

    let response: Response;
    try {
      response = await fetch(
        url,
        requestInterceptor(
          {
            ...init,
            headers,
            body: json !== undefined ? JSON.stringify(json) : body,
            signal: controller.signal,
          },
          url,
        ),
      );
    } catch (error) {
      if (callerSignal?.aborted) throw error;

      throw new ApiRequestError(
        timedOut
          ? 'Сервер не ответил вовремя. Попробуйте ещё раз.'
          : 'Нет соединения с сервером. Проверьте интернет.',
        0,
      );
    }

    await responseInterceptor(response);

    if (response.status === 204 || response.status === 205) {
      return undefined as T;
    }

    return await parseBody<T>(response);
  } finally {
    window.clearTimeout(timer);
    callerSignal?.removeEventListener('abort', forwardAbort);
  }
}
