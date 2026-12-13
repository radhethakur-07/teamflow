import React from 'react';
import { Loader2 } from 'lucide-react';
import { cn } from '../../utils/cn.js';

export const Button = ({
  children,
  variant = 'primary',
  size = 'md',
  isLoading = false,
  disabled = false,
  className = '',
  leftIcon: LeftIcon,
  rightIcon: RightIcon,
  type = 'button',
  onClick,
  ...props
}) => {
  const baseStyles =
    'inline-flex items-center justify-center font-heading font-extrabold uppercase tracking-wider rounded-xl border-2 border-ink transition-all duration-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-signal focus-visible:ring-offset-2 focus-visible:ring-offset-paper-50 disabled:opacity-50 disabled:cursor-not-allowed select-none';

  const variants = {
    primary:
      'bg-signal hover:bg-signal-600 text-ink shadow-clay-signal hover:-translate-x-[1px] hover:-translate-y-[1px] active:translate-x-[2px] active:translate-y-[2px] active:shadow-clay-pressed',
    secondary:
      'bg-white hover:bg-ochre-100 text-ink shadow-clay-sm hover:-translate-x-[1px] hover:-translate-y-[1px] active:translate-x-[2px] active:translate-y-[2px] active:shadow-clay-pressed',
    ochre:
      'bg-ochre-400 hover:bg-ochre-500 text-ink shadow-clay-sm hover:-translate-x-[1px] hover:-translate-y-[1px] active:translate-x-[2px] active:translate-y-[2px] active:shadow-clay-pressed',
    ink:
      'bg-ink hover:bg-ink-800 text-white shadow-clay-ink hover:-translate-x-[1px] hover:-translate-y-[1px] active:translate-x-[2px] active:translate-y-[2px] active:shadow-clay-pressed',
    ghost:
      'bg-transparent border-transparent hover:border-ink hover:bg-paper-100 text-ink rounded-xl active:translate-y-[1px]',
    danger:
      'bg-crimson-500 hover:bg-crimson-600 text-white shadow-clay-sm hover:-translate-x-[1px] hover:-translate-y-[1px] active:translate-x-[2px] active:translate-y-[2px] active:shadow-clay-pressed',
  };

  const sizes = {
    sm: 'text-[11px] px-3.5 py-2 gap-1.5',
    md: 'text-xs px-4.5 px-5 py-2.5 gap-2',
    lg: 'text-sm px-6 py-3.5 gap-2.5',
  };

  return (
    <button
      type={type}
      disabled={disabled || isLoading}
      onClick={onClick}
      className={cn(baseStyles, variants[variant] || variants.primary, sizes[size], className)}
      {...props}
    >
      {isLoading ? (
        <Loader2 className="w-4 h-4 animate-spin text-current stroke-[2.5]" />
      ) : LeftIcon ? (
        <LeftIcon className="w-4 h-4 text-current stroke-[2.25]" />
      ) : null}
      <span>{children}</span>
      {!isLoading && RightIcon ? (
        <RightIcon className="w-4 h-4 text-current stroke-[2.25]" />
      ) : null}
    </button>
  );
};

export default Button;
