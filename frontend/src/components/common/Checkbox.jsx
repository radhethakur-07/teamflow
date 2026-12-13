import React, { useId } from 'react';
import { Check } from 'lucide-react';
import { cn } from '../../utils/cn.js';

export const Checkbox = React.forwardRef(
  (
    {
      label,
      description,
      checked = false,
      onChange,
      disabled = false,
      className = '',
      id,
      ...props
    },
    ref
  ) => {
    const generatedId = useId();
    const checkboxId = id || generatedId;

    return (
      <label
        htmlFor={checkboxId}
        className={cn(
          'flex items-start gap-3 select-none cursor-pointer group',
          disabled && 'opacity-50 cursor-not-allowed',
          className
        )}
      >
        <div className="relative flex items-center justify-center mt-0.5 shrink-0">
          <input
            ref={ref}
            id={checkboxId}
            type="checkbox"
            checked={checked}
            disabled={disabled}
            onChange={(e) => onChange && onChange(e.target.checked)}
            className="sr-only peer"
            {...props}
          />
          <div
            className={cn(
              'w-5 h-5 border-2 border-ink transition-all duration-100 flex items-center justify-center',
              checked
                ? 'bg-signal text-ink shadow-[1px_1px_0px_#111111]'
                : 'bg-white group-hover:bg-paper-100 peer-focus-visible:ring-2 peer-focus-visible:ring-signal'
            )}
          >
            {checked && <Check className="w-3.5 h-3.5 stroke-[3.25]" />}
          </div>
        </div>

        {(label || description) && (
          <div className="text-left">
            {label && (
              <span className="text-sm font-semibold text-ink leading-tight block">
                {label}
              </span>
            )}
            {description && (
              <p className="text-xs text-ink-500 mt-0.5">{description}</p>
            )}
          </div>
        )}
      </label>
    );
  }
);

Checkbox.displayName = 'Checkbox';

export const Toggle = ({
  checked = false,
  onChange,
  label,
  disabled = false,
  className = '',
}) => {
  return (
    <label
      className={cn(
        'flex items-center justify-between gap-4 cursor-pointer select-none',
        disabled && 'opacity-50 cursor-not-allowed',
        className
      )}
    >
      {label && <span className="text-sm font-semibold text-ink">{label}</span>}
      <button
        type="button"
        role="switch"
        aria-checked={checked}
        disabled={disabled}
        onClick={() => onChange && onChange(!checked)}
        className={cn(
          'w-12 h-7 border-2 border-ink transition-colors duration-100 relative p-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-signal',
          checked ? 'bg-signal' : 'bg-paper-200'
        )}
      >
        <span
          className={cn(
            'w-5 h-5 border-2 border-ink bg-white block transition-transform duration-100',
            checked ? 'translate-x-5' : 'translate-x-0'
          )}
        />
      </button>
    </label>
  );
};
