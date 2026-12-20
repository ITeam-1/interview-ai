import { QueryClient } from '@tanstack/react-query';
import { isApiRequestError } from './errors';


function shouldRetryQuery(failureCount: number, error: unknown): boolean {
  if (isApiRequestError(error)) {
    const isClientError = error.status >= 400 && error.status < 500;
    const isRetryableClientError = error.status === 408 || error.status === 429;
    if (isClientError && !isRetryableClientError) return false;
  }

  return failureCount < 2;
}

export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 60 * 1000,
      gcTime: 5 * 60 * 1000,
      retry: shouldRetryQuery,
      refetchOnWindowFocus: false,
    },
    mutations: {
      retry: 0,
    },
  },
});
