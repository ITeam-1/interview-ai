import type { PropsWithChildren } from 'react';
import { ErrorBoundary } from './ErrorBoundary';
import { QueryProvider } from './QueryProvider';
import { ThemeProvider } from './ThemeProvider';
import { ToastProvider } from '../../ui/Toast';
import { AuthInitializer } from '../../core/auth/AuthInitializer';

export function AppProviders({ children }: PropsWithChildren) {
  return (
    <ErrorBoundary>
      <ToastProvider>
        <QueryProvider>
          <ThemeProvider>
            <AuthInitializer>{children}</AuthInitializer>
          </ThemeProvider>
        </QueryProvider>
      </ToastProvider>
    </ErrorBoundary>
  );
}
