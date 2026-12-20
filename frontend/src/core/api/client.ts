import { env } from '../config/env';
import type { ApiError } from '../types/api';
import {
  requestInterceptor,
  responseInterceptor,
} from './interceptors';

const API_BASE_URL = env.apiBaseUrl ?? '';

export async function apiRequest<T>(
  endpoint: string,
  options: RequestInit = {},
): Promise<T> {
  const requestOptions = requestInterceptor(options);

  const response = await fetch(
    `${API_BASE_URL}${endpoint}`,
    requestOptions,
  );

  await responseInterceptor(response);

  if (response.status === 204) {
    return undefined as T;
  }

  try {
    return (await response.json()) as T;
  } catch {
    const error: ApiError = {
      message: 'Invalid server response',
      status: response.status,
    };

    throw error;
  }
}
