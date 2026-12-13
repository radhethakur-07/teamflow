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
              'w-4 h-4 rounded-md border transition-colors duration-200 ease-botanical flex items-center justify-center',
              checked
                ? 'bg-forest-900 border-forest-900 text-sakura-200 shadow-xs'
                : 'bg-cream-50 border-cream-400 group-hover:border-forest-700 peer-focus-visible:ring-2 peer-focus-visible:ring-forest-700/30'
            )}
          >
            {checked && <Check className="w-3 h-3 stroke-[2.75]" aria-hidden="true" />}
          </div>
        </div>

        {(label || description) && (
          <div className="text-left">
            {label && (
              <span className="text-sm font-medium text-charcoal leading-snug block">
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
      {label && <span className="text-sm font-medium text-charcoal">{label}</span>}
      <button
        type="button"
        role="switch"
        aria-checked={checked}
        disabled={disabled}
        onClick={() => onChange && onChange(!checked)}
        className={cn(
          'w-11 h-6 rounded-full border transition-colors duration-200 ease-botanical relative p-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest-700/40',
          checked
            ? 'bg-forest-700 border-forest-700'
            : 'bg-ivory border-paper-300'
        )}
      >
        <span
          className={cn(
            'w-4 h-4 rounded-full bg-white shadow-xs block transition-transform duration-200 ease-botanical mt-[1px]',
            checked ? 'translate-x-5' : 'translate-x-0.5'
          )}
        />
      </button>
    </label>
  );
};

export default Checkbox;
