import type { HTMLAttributes, ReactNode } from 'react';

interface CardProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
  padding?: 'sm' | 'md' | 'lg';
  variant?: 'default' | 'outlined';
}

export function Card({
  children,
  padding = 'md',
  variant = 'default',
  className = '',
  ...props
}: CardProps) {
  return (
    <div
      {...props}
      className={['ui-card', `ui-card--${padding}`, `ui-card--${variant}`, className].filter(Boolean).join(' ')}
    >
      {children}
    </div>
  );
}

interface CardHeaderProps {
  title: string;
  description?: string;
  action?: ReactNode;
  titleId?: string;
}

export function CardHeader({ title, description, action, titleId }: CardHeaderProps) {
  return (
    <div className="ui-card__header">
      <div>
        <h3 id={titleId} className="ui-card__title">{title}</h3>
        {description && <p className="ui-card__description">{description}</p>}
      </div>
      {action && <div className="ui-card__action">{action}</div>}
    </div>
  );
}
