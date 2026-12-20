import type { ReactNode } from 'react';

interface ErrorStateProps {
  title?: string;
  description?: string;
  onRetry?: () => void;
  action?: ReactNode;
}

export function ErrorState({
  title = 'Что-то пошло не так',
  description = 'Не удалось загрузить данные. Попробуйте ещё раз.',
  onRetry,
  action,
}: ErrorStateProps) {
  return (
    <section className="ui-error-state" role="alert">
      <span className="ui-error-state__icon" aria-hidden="true">!</span>
      <h2 className="ui-error-state__title">{title}</h2>
      <p className="ui-error-state__description">{description}</p>
      {action ?? (onRetry ? (
        <button type="button" className="ui-error-state__button" onClick={onRetry}>
          Повторить
        </button>
      ) : null)}
    </section>
  );
}
