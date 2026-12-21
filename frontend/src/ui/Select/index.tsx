import type { SelectHTMLAttributes } from 'react';
import { useId } from 'react';

export interface SelectOption {
  label: string;
  value: string;
  disabled?: boolean;
}

interface SelectProps extends Omit<SelectHTMLAttributes<HTMLSelectElement>, 'size'> {
  label?: string;
  error?: string;
  hint?: string;
  options: SelectOption[];
  placeholder?: string;
}

export function Select({
  label,
  error,
  hint,
  options,
  placeholder = 'Выберите значение',
  id,
  className = '',
  'aria-describedby': ariaDescribedBy,
  'aria-invalid': ariaInvalid,
  ...props
}: SelectProps) {
  const generatedId = useId();
  const selectId = id ?? generatedId;
  const errorId = `${selectId}-error`;
  const hintId = `${selectId}-hint`;
  const descriptionIds = [
    ariaDescribedBy,
    error ? errorId : hint ? hintId : undefined,
  ].filter(Boolean).join(' ') || undefined;

  return (
    <div className="ui-field">
      {label && <label className="ui-label" htmlFor={selectId}>{label}</label>}
      <select
        {...props}
        id={selectId}
        className={['ui-select', error ? 'ui-select--error' : '', className].filter(Boolean).join(' ')}
        aria-invalid={error ? true : ariaInvalid}
        aria-describedby={descriptionIds}
      >
        <option value="" disabled>{placeholder}</option>
        {options.map((option) => (
          <option key={option.value} value={option.value} disabled={option.disabled}>
            {option.label}
          </option>
        ))}
      </select>
      {error && <span className="ui-field__error" id={errorId}>{error}</span>}
      {!error && hint && <span className="ui-field__hint" id={hintId}>{hint}</span>}
    </div>
  );
}
