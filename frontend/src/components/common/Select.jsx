import React, { useId } from 'react';
import { ChevronDown } from 'lucide-react';
import { cn } from '../../utils/cn.js';

export const Select = React.forwardRef(
  (
    {
      label,
      error,
      helperText,
      options = [],
      className = '',
      id,
      children,
      ...props
    },
    ref
  ) => {
    const generatedId = useId();
    const selectId = id || props.name || generatedId;

    return (
      <div className="w-full space-y-1.5 text-left">
        {label && (
          <label
            htmlFor={selectId}
            className="block text-xs font-sans font-semibold text-charcoal-800"
          >
            {label}
          </label>
        )}

        <div className="relative">
          <select
            ref={ref}
            id={selectId}
            className={cn(
              'w-full appearance-none rounded-[2px] bg-cream-50 text-charcoal border-[1.5px] py-2.5 pl-3.5 pr-9 text-sm transition-colors duration-150 ease-botanical focus:outline-none disabled:bg-cream-200 disabled:text-ink-500 disabled:cursor-not-allowed cursor-pointer',
              error
                ? 'border-crimson-600 focus:ring-2 focus:ring-crimson-500/25'
                : 'border-forest-900/35 hover:border-forest-900 focus:border-forest-900 focus:ring-2 focus:ring-sakura-200/80',
              className
            )}
            {...props}
          >
            {children ||
              options.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
          </select>

          <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none text-ink-500">
            <ChevronDown className="w-4 h-4 stroke-[1.85]" aria-hidden="true" />
          </div>
        </div>

        {error ? (
          <p className="text-xs font-medium text-crimson-600">{error}</p>
        ) : helperText ? (
          <p className="text-xs text-ink-500">{helperText}</p>
        ) : null}
      </div>
    );
  }
);

Select.displayName = 'Select';
export default Select;
