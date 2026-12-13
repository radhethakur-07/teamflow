import React, { useId } from 'react';
import { cn } from '../../utils/cn.js';

export const Textarea = React.forwardRef(
  (
    {
      label,
      error,
      helperText,
      className = '',
      id,
      rows = 3,
      disabled = false,
      ...props
    },
    ref
  ) => {
    const generatedId = useId();
    const textareaId = id || props.name || generatedId;

    return (
      <div className="w-full space-y-1.5 text-left">
        {label && (
          <label
            htmlFor={textareaId}
            className="block text-xs font-sans font-semibold text-charcoal-800"
          >
            {label}
          </label>
        )}

        <textarea
          ref={ref}
          id={textareaId}
          rows={rows}
          disabled={disabled}
          className={cn(
            'w-full rounded-[2px] bg-cream-50 text-charcoal border-[1.5px] py-2.5 px-3.5 text-sm transition-colors duration-150 ease-botanical placeholder:text-ink-400 focus:bg-cream focus:outline-none disabled:bg-cream-200 disabled:text-ink-500 disabled:cursor-not-allowed resize-none',
            error
              ? 'border-crimson-600 focus:ring-2 focus:ring-crimson-500/25'
              : 'border-forest-900/35 hover:border-forest-900 focus:border-forest-900 focus:ring-2 focus:ring-sakura-200/80',
            className
          )}
          {...props}
        />

        {error ? (
          <p className="text-xs font-medium text-crimson-600">{error}</p>
        ) : helperText ? (
          <p className="text-xs text-ink-500">{helperText}</p>
        ) : null}
      </div>
    );
  }
);

Textarea.displayName = 'Textarea';
export default Textarea;
