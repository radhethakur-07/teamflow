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
            className="block text-[11px] font-heading font-extrabold uppercase tracking-wider text-ink"
          >
            {label}
          </label>
        )}

        <div className="relative">
          <select
            ref={ref}
            id={selectId}
            className={cn(
              'w-full appearance-none rounded-xl bg-paper-50 text-ink border-2 py-2.5 pl-3.5 pr-9 text-sm font-semibold transition-all duration-100 focus:outline-none disabled:bg-paper-100 disabled:text-ink-500 disabled:cursor-not-allowed cursor-pointer',
              error
                ? 'border-crimson-500 bg-crimson-50 shadow-[2px_2px_0px_#D92D20]'
                : 'border-ink shadow-clay-well focus:bg-white focus:shadow-clay-xs',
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

          <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none text-ink">
            <ChevronDown className="w-4 h-4 stroke-[2.5]" />
          </div>
        </div>

        {error ? (
          <p className="text-xs font-mono font-bold text-crimson-600">
            ERR: {error}
          </p>
        ) : helperText ? (
          <p className="text-xs text-ink-500">{helperText}</p>
        ) : null}
      </div>
    );
  }
);

Select.displayName = 'Select';
export default Select;
