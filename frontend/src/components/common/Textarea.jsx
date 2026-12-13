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
            className="block text-xs font-heading font-semibold text-ink-800"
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
            'w-full rounded-lg bg-white text-ink border py-2.5 px-3.5 text-sm transition-colors duration-150 placeholder:text-ink-400 focus:outline-none disabled:bg-paper-100 disabled:text-ink-500 disabled:cursor-not-allowed resize-none shadow-xs',
            error
              ? 'border-crimson-500 focus:ring-2 focus:ring-crimson-500/20'
              : 'border-paper-200 hover:border-paper-300 focus:border-signal focus:ring-2 focus:ring-signal/15',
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
