interface LoaderProps {
  size?: 'sm' | 'md' | 'lg';
  label?: string;
  fullScreen?: boolean;
}

export function Loader({
  size = 'md',
  label = 'Загрузка...',
  fullScreen = false,
}: LoaderProps) {
  return (
    <div
      className={`ui-loader ${fullScreen ? 'ui-loader--fullscreen' : ''}`}
      role="status"
      aria-label={label || 'Загрузка'}
    >
      <span className={`ui-loader__spinner ui-loader__spinner--${size}`} aria-hidden="true" />
      {label && <span className="ui-loader__label">{label}</span>}
    </div>
  );
}
