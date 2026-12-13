import React from 'react';
import { cn } from '../../utils/cn.js';

export const Badge = ({
  children,
  variant = 'ink',
  size = 'md',
  dot = false,
  className = '',
  title,
}) => {
  const baseStyles =
    'inline-flex items-center font-sans font-semibold rounded-full border select-none whitespace-nowrap leading-none';

  const variants = {
    forest: 'bg-forest-900 text-sakura-200 border-forest-800',
    sage: 'bg-forest-100 text-forest-900 border-forest-300',
    mint: 'bg-forest-100 text-forest-900 border-forest-300',
    moss: 'bg-forest-50 text-forest-700 border-forest-300',
    sakura: 'bg-sakura-200 text-forest-900 border-sakura-400',
    blush: 'bg-sakura-100 text-sakura-800 border-sakura-300',
    signal: 'bg-sakura-200 text-forest-900 border-sakura-400',
    terracotta: 'bg-peach-200 text-forest-900 border-peach-300',
    peach: 'bg-peach-200 text-forest-900 border-peach-300',
    ochre: 'bg-amber-100 text-amber-700 border-amber-200',
    mustard: 'bg-amber-100 text-amber-700 border-amber-200',
    cobalt: 'bg-forest-100 text-forest-900 border-forest-300',
    lavender: 'bg-sakura-100 text-sakura-800 border-sakura-300',
    crimson: 'bg-crimson-100 text-crimson-700 border-crimson-200',
    ink: 'bg-cream-200 text-charcoal-800 border-cream-300',
    charcoal: 'bg-cream-200 text-charcoal-800 border-cream-300',
    solid: 'bg-forest-950 text-cream border-forest-900',
  };

  const dotColors = {
    forest: 'bg-sakura-200',
    sage: 'bg-forest-700',
    mint: 'bg-forest-700',
    moss: 'bg-forest-500',
    sakura: 'bg-forest-900',
    blush: 'bg-sakura-700',
    signal: 'bg-forest-900',
    terracotta: 'bg-forest-900',
    peach: 'bg-forest-900',
    ochre: 'bg-amber-500',
    mustard: 'bg-amber-500',
    cobalt: 'bg-forest-700',
    lavender: 'bg-sakura-700',
    crimson: 'bg-crimson-600',
    ink: 'bg-charcoal-600',
    charcoal: 'bg-charcoal-600',
    solid: 'bg-sakura-200',
  };

  const sizes = {
    sm: 'text-[11px] px-2.5 py-1 gap-1.5',
    md: 'text-xs px-3 py-1 gap-1.5',
    lg: 'text-xs px-3.5 py-1.5 gap-2',
  };

  return (
    <span
      title={title}
      className={cn(
        baseStyles,
        variants[variant] || variants.ink,
        sizes[size] || sizes.md,
        className
      )}
    >
      {dot && (
        <span
          className={cn(
            'w-1.5 h-1.5 rounded-full shrink-0',
            dotColors[variant] || dotColors.ink
          )}
          aria-hidden="true"
        />
      )}
      <span>{children}</span>
    </span>
  );
};

export default Badge;
