import type { PropsWithChildren } from 'react';
import { QueryProvider } from './QueryProvider';
import { ThemeProvider } from './ThemeProvider';
import { ToastProvider } from '../../ui/Toast';

export function AppProviders({ children }: PropsWithChildren) {
  return (
    <ToastProvider>
      <QueryProvider>
        <ThemeProvider>
          {children}
        </ThemeProvider>
      </QueryProvider>
    </ToastProvider>
  );
}
