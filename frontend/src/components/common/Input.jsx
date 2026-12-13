import React, { useId } from 'react';
import { cn } from '../../utils/cn.js';

export const Input = React.forwardRef(
  (
    {
      label,
      error,
      helperText,
      leftIcon: LeftIconProp,
      leadingIcon,
      rightIcon: RightIconProp,
      trailingIcon,
      rightElement,
      trailingElement,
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
    const LeftIcon = LeftIconProp;
    const RightIcon = RightIconProp;
    const startAdornment = LeftIcon ? (
      <LeftIcon className="w-4 h-4 stroke-[1.75]" aria-hidden="true" />
    ) : (
      leadingIcon
    );
    const endAdornment = rightElement || trailingElement;
    const endIconEl = RightIcon ? (
      <RightIcon className="w-4 h-4 stroke-[1.75]" aria-hidden="true" />
    ) : (
      trailingIcon
    );

    return (
      <div className="w-full space-y-1.5 text-left">
        {label && (
          <label
            htmlFor={inputId}
            className="block text-xs font-sans font-semibold text-ink-700"
          >
            {label}
          </label>
        )}

        <div className="relative">
          {startAdornment && (
            <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-ink-500 z-10">
              {startAdornment}
            </div>
          )}

          <input
            ref={ref}
            id={inputId}
            type={type}
            disabled={disabled}
            className={cn(
              'w-full rounded-[8px] bg-stone-50 text-ink border py-2.5 text-sm transition-colors duration-150 ease-studio placeholder:text-ink-400 focus:bg-bone focus:outline-none disabled:bg-stone-200 disabled:text-ink-500 disabled:cursor-not-allowed',
              startAdornment ? 'pl-10' : 'pl-3.5',
              endAdornment || endIconEl ? 'pr-10' : 'pr-3.5',
              error
                ? 'border-vermilion focus:ring-2 focus:ring-vermilion/20'
                : 'border-stone-400 hover:border-ink-600 focus:border-petrol focus:ring-2 focus:ring-petrol/15',
              className
            )}
            {...props}
          />

          {endAdornment ? (
            <div className="absolute inset-y-0 right-0 pr-3 flex items-center z-10">
              {endAdornment}
            </div>
          ) : endIconEl ? (
            <div
              className={cn(
                'absolute inset-y-0 right-0 pr-3.5 flex items-center text-ink-500 z-10',
                onRightIconClick
                  ? 'cursor-pointer hover:text-ink transition-colors'
                  : 'pointer-events-none'
              )}
              onClick={onRightIconClick}
            >
              {endIconEl}
            </div>
          ) : null}
        </div>

        {error ? (
          <p className="text-xs font-medium text-vermilion">{error}</p>
        ) : helperText ? (
          <p className="text-xs text-ink-500">{helperText}</p>
        ) : null}
      </div>
    );
  }
);

Input.displayName = 'Input';
export default Input;
