import type { CSSProperties } from 'react';

interface SkeletonProps {
  width?: string | number;
  height?: string | number;
  radius?: 'sm' | 'md' | 'lg' | 'circle';
  count?: number;
  className?: string;
}

export function Skeleton({
  width = '100%',
  height = 16,
  radius = 'md',
  count = 1,
  className = '',
}: SkeletonProps) {
  const safeCount = Number.isFinite(count) ? Math.min(100, Math.max(0, Math.floor(count))) : 1;
  const style: CSSProperties = { width, height };

  return (
    <div className="ui-skeleton-group" aria-hidden="true">
      {Array.from({ length: safeCount }, (_, index) => (
        <div
          key={index}
          className={['ui-skeleton', `ui-skeleton--${radius}`, className].filter(Boolean).join(' ')}
          style={style}
        />
      ))}
    </div>
  );
}
