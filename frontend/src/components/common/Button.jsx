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
    'inline-flex items-center justify-center font-heading font-semibold rounded-lg border transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-signal/40 focus-visible:ring-offset-1 disabled:opacity-50 disabled:cursor-not-allowed select-none';

  const variants = {
    primary:
      'bg-signal hover:bg-signal-600 border-signal text-white shadow-xs active:scale-[0.99]',
    secondary:
      'bg-white hover:bg-paper-50 border-paper-200 hover:border-paper-300 text-ink shadow-xs active:scale-[0.99]',
    ochre:
      'bg-ochre-100 hover:bg-ochre-200 border-ochre-200 text-ochre-700 shadow-xs active:scale-[0.99]',
    ink:
      'bg-ink hover:bg-ink-800 border-ink text-white shadow-xs active:scale-[0.99]',
    ghost:
      'bg-transparent border-transparent hover:bg-paper-100 text-ink-700 hover:text-ink',
    danger:
      'bg-crimson-500 hover:bg-crimson-600 border-crimson-500 text-white shadow-xs active:scale-[0.99]',
  };

  const sizes = {
    sm: 'text-xs px-3.5 py-2 gap-1.5',
    md: 'text-sm px-4 py-2.5 gap-2',
    lg: 'text-sm px-6 py-3 gap-2',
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
        <Loader2 className="w-4 h-4 animate-spin text-current" />
      ) : LeftIcon ? (
        <LeftIcon className="w-4 h-4 text-current stroke-[2]" />
      ) : null}
      <span>{children}</span>
      {!isLoading && RightIcon ? (
        <RightIcon className="w-4 h-4 text-current stroke-[2]" />
      ) : null}
    </button>
  );
};

export default Button;
