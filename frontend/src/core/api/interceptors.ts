
import type { ApiError } from '../types/api';

export function requestInterceptor(
  options: RequestInit = {},
): RequestInit {
  const headers = new Headers(options.headers);

  headers.set('Accept', 'application/json');

  const isFormData =
    typeof FormData !== 'undefined' &&
    options.body instanceof FormData;

  if (options.body && !isFormData && !headers.has('Content-Type')) {
    headers.set('Content-Type', 'application/json');
  }

  return {
    ...options,
    headers,
  };
}

export async function responseInterceptor(
  response: Response,
): Promise<Response> {
  if (!response.ok) {
    let message = response.statusText || 'Request failed';

    try {
      const data: unknown = await response.json();

      if (
        typeof data === 'object' &&
        data !== null &&
        'message' in data &&
        typeof data.message === 'string'
      ) {
        message = data.message;
      }
    } catch {
      // Используем стандартное сообщение об ошибке.
    }

    const error: ApiError = {
      message,
      status: response.status,
    };

    throw error;
  }

  return response;
}
