import { Component, type ErrorInfo, type ReactNode } from 'react';
import { ErrorState } from '../../ui';

interface ErrorBoundaryProps {
  children: ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
}

// Перехватывает ошибки рендеринга, чтобы они не превращались в пустой белый экран.
export class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  state: ErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  componentDidCatch(error: unknown, info: ErrorInfo) {
    // Технические детали не показываем пользователю; при подключении мониторинга отправлять их туда.
    console.error('Ошибка рендеринга интерфейса:', error, info.componentStack);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div style={{ display: 'grid', minHeight: '100vh', placeItems: 'center', padding: 24 }}>
          <ErrorState
            title="Произошла непредвиденная ошибка"
            description="Обновите страницу. Если ошибка повторяется, попробуйте позже."
            onRetry={() => window.location.reload()}
          />
        </div>
      );
    }

    return this.props.children;
  }
}
