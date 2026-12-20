import { useEffect, useId, useRef, useState } from 'react';
import type { KeyboardEvent, ReactNode } from 'react';

export interface DropdownItem {
  label: string;
  value: string;
  disabled?: boolean;
  danger?: boolean;
}

interface DropdownProps {
  trigger: ReactNode;
  items: DropdownItem[];
  onSelect: (value: string) => void;
  align?: 'left' | 'right';
  label?: string;
}

export function Dropdown({
  trigger,
  items,
  onSelect,
  align = 'left',
  label = 'Открыть меню',
}: DropdownProps) {
  const [open, setOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const itemRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const menuId = useId();

  const enabledIndexes = items
    .map((item, index) => (item.disabled ? -1 : index))
    .filter((index) => index >= 0);

  const focusItem = (index: number) => {
    itemRefs.current[index]?.focus();
  };

  const openMenu = (position: 'first' | 'last' = 'first') => {
    if (enabledIndexes.length === 0) return;

    setOpen(true);
    const targetIndex = position === 'first'
      ? enabledIndexes[0]
      : enabledIndexes[enabledIndexes.length - 1];

    requestAnimationFrame(() => focusItem(targetIndex));
  };

  useEffect(() => {
    if (!open) return;

    const handlePointerDown = (event: PointerEvent) => {
      if (event.target instanceof Node && !dropdownRef.current?.contains(event.target)) {
        setOpen(false);
      }
    };

    const handleKeyDown = (event: globalThis.KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        setOpen(false);
        triggerRef.current?.focus();
      }
    };

    document.addEventListener('pointerdown', handlePointerDown);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('pointerdown', handlePointerDown);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [open]);

  const handleMenuKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === 'Tab') {
      setOpen(false);
      return;
    }

    if (enabledIndexes.length === 0) return;

    const currentIndex = itemRefs.current.findIndex((item) => item === document.activeElement);
    const currentPosition = enabledIndexes.indexOf(currentIndex);
    const count = enabledIndexes.length;
    let nextPosition: number;

    switch (event.key) {
      case 'ArrowDown':
        nextPosition = currentPosition < 0 ? 0 : (currentPosition + 1) % count;
        break;
      case 'ArrowUp':
        nextPosition = currentPosition < 0 ? count - 1 : (currentPosition - 1 + count) % count;
        break;
      case 'Home':
        nextPosition = 0;
        break;
      case 'End':
        nextPosition = count - 1;
        break;
      default:
        return;
    }

    event.preventDefault();
    focusItem(enabledIndexes[nextPosition]);
  };

  const handleSelect = (value: string) => {
    onSelect(value);
    setOpen(false);
    triggerRef.current?.focus();
  };

  return (
    <div className="ui-dropdown" ref={dropdownRef}>
      <button
        ref={triggerRef}
        type="button"
        className="ui-dropdown__trigger"
        aria-label={label}
        aria-expanded={open}
        aria-haspopup="menu"
        aria-controls={open ? menuId : undefined}
        onClick={() => (open ? setOpen(false) : openMenu())}
        onKeyDown={(event) => {
          if (event.key === 'ArrowDown') {
            event.preventDefault();
            openMenu('first');
          } else if (event.key === 'ArrowUp') {
            event.preventDefault();
            openMenu('last');
          }
        }}
      >
        {trigger}
      </button>

      {open && (
        <div
          id={menuId}
          className={`ui-dropdown__menu ui-dropdown__menu--${align}`}
          role="menu"
          onKeyDown={handleMenuKeyDown}
        >
          {items.map((item, index) => (
            <button
              key={item.value}
              ref={(element) => { itemRefs.current[index] = element; }}
              type="button"
              role="menuitem"
              tabIndex={-1}
              disabled={item.disabled}
              className={[
                'ui-dropdown__item',
                item.danger ? 'ui-dropdown__item--danger' : '',
              ].filter(Boolean).join(' ')}
              onClick={() => handleSelect(item.value)}
            >
              {item.label}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
