import React, { useId } from 'react';
import { cn } from '../../utils/cn.js';

export const Input = React.forwardRef(
  (
    {
      label,
      error,
      helperText,
      leftIcon: LeftIcon,
      rightIcon: RightIcon,
      rightElement,
      onRightIconClick,
      className = '',
      id,
      type = 'text',
      disabled = false,
      ...props
    },
    ref
  ) => {
    const generatedId = useId();
    const inputId = id || props.name || generatedId;

    return (
      <div className="w-full space-y-1.5 text-left">
        {label && (
          <label
            htmlFor={inputId}
            className="block text-[11px] font-heading font-extrabold uppercase tracking-wider text-ink"
          >
            {label}
          </label>
        )}

        <div className="relative">
          {LeftIcon && (
            <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-ink z-10">
              <LeftIcon className="w-4 h-4 stroke-[2.25]" />
            </div>
          )}

          <input
            ref={ref}
            id={inputId}
            type={type}
            disabled={disabled}
            className={cn(
              'w-full rounded-xl bg-paper-50 text-ink border-2 py-2.5 text-sm font-semibold transition-all duration-100 placeholder:text-ink-400 focus:outline-none disabled:bg-paper-100 disabled:text-ink-500 disabled:cursor-not-allowed',
              LeftIcon ? 'pl-10' : 'pl-3.5',
              RightIcon || rightElement ? 'pr-10' : 'pr-3.5',
              error
                ? 'border-crimson-500 bg-crimson-50 shadow-[2px_2px_0px_#D92D20]'
                : 'border-ink shadow-clay-well focus:bg-white focus:shadow-clay-xs',
              className
            )}
            {...props}
          />

          {rightElement ? (
            <div className="absolute inset-y-0 right-0 pr-3 flex items-center z-10">
              {rightElement}
            </div>
          ) : RightIcon ? (
            <div
              className={cn(
                'absolute inset-y-0 right-0 pr-3.5 flex items-center text-ink z-10',
                onRightIconClick
                  ? 'cursor-pointer hover:text-signal transition-colors'
                  : 'pointer-events-none'
              )}
              onClick={onRightIconClick}
            >
              <RightIcon className="w-4 h-4 stroke-[2.25]" />
            </div>
          ) : null}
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

Input.displayName = 'Input';
export default Input;
