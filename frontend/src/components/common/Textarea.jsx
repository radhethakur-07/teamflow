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
            'w-full rounded-xl bg-cream-50 text-charcoal border py-2.5 px-3.5 text-sm transition-colors duration-200 ease-botanical placeholder:text-ink-400 focus:outline-none disabled:bg-cream-200 disabled:text-ink-500 disabled:cursor-not-allowed resize-none shadow-xs',
            error
              ? 'border-crimson-500 focus:ring-2 focus:ring-crimson-500/20'
              : 'border-cream-300 hover:border-forest-700 focus:border-forest-900 focus:ring-2 focus:ring-sakura-200/70',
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
