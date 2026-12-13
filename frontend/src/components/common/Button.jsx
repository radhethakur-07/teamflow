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
    'inline-flex items-center justify-center font-sans font-semibold rounded-xl border transition-[background-color,border-color,color,transform,box-shadow] duration-200 ease-botanical focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest-700/40 focus-visible:ring-offset-1 disabled:opacity-50 disabled:cursor-not-allowed select-none';

  const variants = {
    primary:
      'bg-forest-emerald-grad hover:brightness-110 border-forest-900 text-cream shadow-soft hover:-translate-y-0.5 hover:shadow-elevated active:scale-[0.98]',
    secondary:
      'bg-cream-50 hover:bg-peach-100 border-forest-900/20 hover:border-forest-900 text-forest-900 shadow-xs active:scale-[0.98]',
    sakura:
      'bg-sakura-peach-grad hover:brightness-[1.03] border-2 border-forest-900 text-forest-900 shadow-postal-sm hover:-translate-y-0.5 hover:shadow-postal active:scale-[0.98]',
    peach:
      'bg-peach-200 hover:bg-peach-300 border-forest-900/25 hover:border-forest-900 text-forest-900 shadow-xs hover:-translate-y-0.5 active:scale-[0.98]',
    postal:
      'bg-cream-50 hover:bg-sakura-100 border-2 border-forest-900 text-forest-900 shadow-postal-sm hover:-translate-y-0.5 hover:shadow-postal active:scale-[0.98]',
    mint:
      'bg-forest-100 hover:bg-forest-200 border-forest-400/60 text-forest-900 shadow-xs active:scale-[0.98]',
    ochre:
      'bg-amber-100 hover:bg-amber-200/80 border-amber-200 text-amber-700 shadow-xs active:scale-[0.98]',
    ink:
      'bg-charcoal hover:bg-charcoal-800 border-charcoal text-cream shadow-xs active:scale-[0.98]',
    ghost:
      'bg-transparent border-transparent hover:bg-cream-200/70 text-ink-700 hover:text-forest-900',
    danger:
      'bg-crimson-600 hover:bg-crimson-700 border-crimson-700 text-cream shadow-xs active:scale-[0.98]',
  };

  const sizes = {
    sm: 'text-xs px-3.5 py-2 gap-1.5 min-h-[36px]',
    md: 'text-sm px-4 py-2.5 gap-2 min-h-[42px]',
    lg: 'text-sm px-6 py-3.5 gap-2.5 min-h-[48px]',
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
        <LeftIcon className="w-4 h-4 text-current stroke-[1.9]" aria-hidden="true" />
      ) : null}
      <span>{children}</span>
      {!isLoading && RightIcon ? (
        <RightIcon className="w-4 h-4 text-current stroke-[1.9]" aria-hidden="true" />
      ) : null}
    </button>
  );
};

export default Button;
