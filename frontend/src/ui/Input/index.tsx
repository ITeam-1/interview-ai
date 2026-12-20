import { useId, useState } from 'react';
import type { InputHTMLAttributes, ReactNode } from 'react';

interface InputProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'size'> {
  label?: string;
  error?: string;
  hint?: string;
  leftElement?: ReactNode;
  rightElement?: ReactNode;
}

export function Input({
  label,
  error,
  hint,
  leftElement,
  rightElement,
  id,
  className = '',
  'aria-describedby': ariaDescribedBy,
  'aria-invalid': ariaInvalid,
  ...props
}: InputProps) {
  const generatedId = useId();
  const inputId = id ?? generatedId;
  const errorId = `${inputId}-error`;
  const hintId = `${inputId}-hint`;
  const descriptionIds = [
    ariaDescribedBy,
    error ? errorId : hint ? hintId : undefined,
  ].filter(Boolean).join(' ') || undefined;

  const wrapperClasses = ['ui-input-wrapper', error ? 'ui-input-wrapper--error' : '']
    .filter(Boolean)
    .join(' ');

  return (
    <div className="ui-field">
      {label && <label className="ui-label" htmlFor={inputId}>{label}</label>}

      <div className={wrapperClasses}>
        {leftElement && <span className="ui-input__element">{leftElement}</span>}
        <input
          {...props}
          id={inputId}
          className={['ui-input', className].filter(Boolean).join(' ')}
          aria-invalid={error ? true : ariaInvalid}
          aria-describedby={descriptionIds}
        />
        {rightElement && <span className="ui-input__element">{rightElement}</span>}
      </div>

      {error && <span className="ui-field__error" id={errorId}>{error}</span>}
      {!error && hint && <span className="ui-field__hint" id={hintId}>{hint}</span>}
    </div>
  );
}

type PasswordInputProps = Omit<InputProps, 'type' | 'rightElement'>;

export function PasswordInput(props: PasswordInputProps) {
  const [visible, setVisible] = useState(false);

  return (
    <Input
      {...props}
      type={visible ? 'text' : 'password'}
      autoComplete={props.autoComplete ?? 'current-password'}
      rightElement={
        <button
          type="button"
          className="ui-input__toggle"
          onClick={() => setVisible((value) => !value)}
          aria-label="Показать пароль"
          aria-pressed={visible}
        >
          {visible ? 'Скрыть' : 'Показать'}
        </button>
      }
    />
  );
}
