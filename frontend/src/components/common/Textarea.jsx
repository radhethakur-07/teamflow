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
            className="block text-[11px] font-heading font-extrabold uppercase tracking-wider text-ink"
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
            'w-full rounded-xl bg-paper-50 text-ink border-2 py-2.5 px-3.5 text-sm font-medium transition-all duration-100 placeholder:text-ink-400 focus:outline-none disabled:bg-paper-100 disabled:text-ink-500 disabled:cursor-not-allowed resize-none',
            error
              ? 'border-crimson-500 bg-crimson-50 shadow-[2px_2px_0px_#D92D20]'
              : 'border-ink shadow-clay-well focus:bg-white focus:shadow-clay-xs',
            className
          )}
          {...props}
        />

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

Textarea.displayName = 'Textarea';
export default Textarea;
