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
            className="block text-xs font-heading font-semibold text-ink-800"
          >
            {label}
          </label>
        )}

        <div className="relative">
          <select
            ref={ref}
            id={selectId}
            className={cn(
              'w-full appearance-none rounded-lg bg-white text-ink border py-2.5 pl-3.5 pr-9 text-sm transition-colors duration-150 focus:outline-none disabled:bg-paper-100 disabled:text-ink-500 disabled:cursor-not-allowed cursor-pointer shadow-xs',
              error
                ? 'border-crimson-500 focus:ring-2 focus:ring-crimson-500/20'
                : 'border-paper-200 hover:border-paper-300 focus:border-signal focus:ring-2 focus:ring-signal/15',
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
            <ChevronDown className="w-4 h-4 stroke-[2]" />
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
