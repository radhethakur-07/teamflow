import React from 'react';
import { Loader2 } from 'lucide-react';
import { cn } from '../../utils/cn.js';

export const Button = ({
  children,
  as: Component = 'button',
  variant = 'primary',
  size = 'md',
  isLoading = false,
  disabled = false,
  fullWidth = false,
  className = '',
  leftIcon: LeftIconProp,
  rightIcon: RightIconProp,
  startIcon,
  endIcon,
  type = 'button',
  onClick,
  ...props
}) => {
  const LeftIcon = LeftIconProp;
  const RightIcon = RightIconProp;

  const baseStyles =
    'inline-flex items-center justify-center font-sans font-semibold tracking-[-0.01em] rounded-[8px] border transition-[background-color,border-color,color,transform] duration-150 ease-studio focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-petrol focus-visible:ring-offset-2 focus-visible:ring-offset-bone disabled:opacity-50 disabled:cursor-not-allowed select-none whitespace-nowrap';

  const variants = {
    primary:
      'bg-vermilion hover:bg-vermilion-700 border-vermilion hover:border-vermilion-700 text-bone shadow-xs active:translate-y-[1px]',
    secondary:
      'bg-stone-100 hover:bg-stone-200 border-stone-400 hover:border-ink-600 text-ink active:translate-y-[1px]',
    petrol:
      'bg-petrol hover:bg-petrol-800 border-petrol hover:border-petrol-800 text-bone shadow-xs active:translate-y-[1px]',
    outline:
      'bg-bone hover:bg-stone-100 border-ink text-ink active:translate-y-[1px]',
    dark:
      'bg-ink hover:bg-ink-800 border-ink text-bone shadow-xs active:translate-y-[1px]',
    ink:
      'bg-ink hover:bg-ink-800 border-ink text-bone active:translate-y-[1px]',
    forest:
      'bg-ink hover:bg-ink-800 border-ink text-bone active:translate-y-[1px]',
    sakura:
      'bg-stone-100 hover:bg-stone-200 border-stone-400 text-ink active:translate-y-[1px]',
    peach:
      'bg-stone-200 hover:bg-stone-300 border-stone-400 text-ink active:translate-y-[1px]',
    postal:
      'bg-stone-100 hover:bg-stone-200 border-ink text-ink active:translate-y-[1px]',
    mint:
      'bg-petrol-100 hover:bg-petrol-200 border-petrol/40 text-petrol-800 active:translate-y-[1px]',
    ochre:
      'bg-ochre-100 hover:bg-ochre-50 border-ochre-500/50 text-ochre-700 active:translate-y-[1px]',
    ghost:
      'bg-transparent border-transparent hover:bg-stone-200/80 text-ink',
    danger:
      'bg-vermilion hover:bg-vermilion-700 border-vermilion text-bone active:translate-y-[1px]',
  };

  const sizes = {
    sm: 'text-xs px-3.5 py-2 gap-1.5 min-h-[36px]',
    md: 'text-sm px-5 py-2.5 gap-2 min-h-[42px]',
    lg: 'text-[15px] px-6 py-3 gap-2.5 min-h-[48px]',
  };

  const componentProps =
    Component === 'button'
      ? { type, disabled: disabled || isLoading, onClick, ...props }
      : { onClick, ...props };

  return (
    <Component
      className={cn(
        baseStyles,
        variants[variant] || variants.primary,
        sizes[size] || sizes.md,
        fullWidth && 'w-full',
        className
      )}
      {...componentProps}
    >
      {isLoading ? (
        <Loader2 className="w-4 h-4 animate-spin text-current" />
      ) : LeftIcon ? (
        <LeftIcon className="w-4 h-4 text-current stroke-[2]" aria-hidden="true" />
      ) : startIcon ? (
        startIcon
      ) : null}
      <span>{children}</span>
      {!isLoading && RightIcon ? (
        <RightIcon className="w-4 h-4 text-current stroke-[2]" aria-hidden="true" />
      ) : !isLoading && endIcon ? (
        endIcon
      ) : null}
    </Component>
  );
};

export default Button;
