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
            className="block text-xs font-sans font-semibold text-ink-700"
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
            'w-full rounded-[8px] bg-stone-50 text-ink border py-2.5 px-3.5 text-sm transition-colors duration-150 ease-studio placeholder:text-ink-400 focus:bg-bone focus:outline-none disabled:bg-stone-200 disabled:text-ink-500 disabled:cursor-not-allowed resize-none',
            error
              ? 'border-vermilion focus:ring-2 focus:ring-vermilion/20'
              : 'border-stone-400 hover:border-ink-600 focus:border-petrol focus:ring-2 focus:ring-petrol/15',
            className
          )}
          {...props}
        />

        {error ? (
          <p className="text-xs font-medium text-vermilion">{error}</p>
        ) : helperText ? (
          <p className="text-xs text-ink-500">{helperText}</p>
        ) : null}
      </div>
    );
  }
);

Textarea.displayName = 'Textarea';
export default Textarea;
