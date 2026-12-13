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
            className="block text-xs font-sans font-semibold text-charcoal-800"
          >
            {label}
          </label>
        )}

        <div className="relative">
          {LeftIcon && (
            <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-ink-400 z-10">
              <LeftIcon className="w-4 h-4 stroke-[1.75]" aria-hidden="true" />
            </div>
          )}

          <input
            ref={ref}
            id={inputId}
            type={type}
            disabled={disabled}
            className={cn(
              'w-full rounded-[2px] bg-cream-50 text-charcoal border-[1.5px] py-2.5 text-sm transition-colors duration-150 ease-botanical placeholder:text-ink-400 focus:bg-cream focus:outline-none disabled:bg-cream-200 disabled:text-ink-500 disabled:cursor-not-allowed',
              LeftIcon ? 'pl-10' : 'pl-3.5',
              RightIcon || rightElement ? 'pr-10' : 'pr-3.5',
              error
                ? 'border-crimson-600 focus:ring-2 focus:ring-crimson-500/25'
                : 'border-forest-900/35 hover:border-forest-900 focus:border-forest-900 focus:ring-2 focus:ring-sakura-200/80',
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
                'absolute inset-y-0 right-0 pr-3.5 flex items-center text-ink-400 z-10',
                onRightIconClick
                  ? 'cursor-pointer hover:text-forest-900 transition-colors'
                  : 'pointer-events-none'
              )}
              onClick={onRightIconClick}
            >
              <RightIcon className="w-4 h-4 stroke-[1.75]" aria-hidden="true" />
            </div>
          ) : null}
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

Input.displayName = 'Input';
export default Input;
