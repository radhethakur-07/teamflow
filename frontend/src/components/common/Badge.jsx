import React from 'react';
import { cn } from '../../utils/cn.js';

/**
 * Architectural Micro-Label — Crisp 6px corner tag in Spline Sans Mono (never rounded-full).
 */
export const Badge = ({
  children,
  variant = 'ink',
  size = 'md',
  dot = false,
  className = '',
  title,
}) => {
  const baseStyles =
    'inline-flex items-center font-mono font-medium uppercase tracking-[0.06em] rounded-[6px] border select-none whitespace-nowrap leading-none';

  const variants = {
    vermilion: 'bg-vermilion-100 text-vermilion-700 border-vermilion/30',
    petrol: 'bg-petrol-100 text-petrol-800 border-petrol/30',
    stone: 'bg-stone-200 text-ink-700 border-stone-400',
    dark: 'bg-ink text-bone border-ink',
    moss: 'bg-moss-100 text-moss-700 border-moss-600/30',
    ochre: 'bg-ochre-100 text-ochre-700 border-ochre-500/35',
    crimson: 'bg-vermilion-100 text-vermilion-700 border-vermilion/35',
    // Semantic compatibility aliases
    forest: 'bg-petrol-100 text-petrol-800 border-petrol/30',
    sage: 'bg-moss-100 text-moss-700 border-moss-600/30',
    mint: 'bg-petrol-100 text-petrol-800 border-petrol/30',
    sakura: 'bg-vermilion-100 text-vermilion-700 border-vermilion/30',
    blush: 'bg-vermilion-50 text-vermilion-700 border-vermilion/25',
    signal: 'bg-vermilion text-bone border-vermilion',
    terracotta: 'bg-ochre-100 text-ochre-700 border-ochre-500/35',
    peach: 'bg-stone-200 text-ink-800 border-stone-400',
    mustard: 'bg-ochre-100 text-ochre-700 border-ochre-500/35',
    cobalt: 'bg-petrol-100 text-petrol-800 border-petrol/30',
    lavender: 'bg-stone-200 text-ink-700 border-stone-400',
    ink: 'bg-stone-100 text-ink-700 border-stone-400',
    charcoal: 'bg-stone-200 text-ink border-stone-400',
    solid: 'bg-ink text-bone border-ink',
  };

  const dotColors = {
    vermilion: 'bg-vermilion',
    petrol: 'bg-petrol',
    stone: 'bg-ink-600',
    dark: 'bg-bone',
    moss: 'bg-moss-700',
    ochre: 'bg-ochre-500',
    crimson: 'bg-vermilion',
    forest: 'bg-petrol',
    sage: 'bg-moss-700',
    mint: 'bg-petrol',
    sakura: 'bg-vermilion',
    blush: 'bg-vermilion',
    signal: 'bg-bone',
    terracotta: 'bg-ochre-700',
    peach: 'bg-ink-700',
    mustard: 'bg-ochre-500',
    cobalt: 'bg-petrol',
    lavender: 'bg-ink-600',
    ink: 'bg-ink-500',
    charcoal: 'bg-ink',
    solid: 'bg-petrol-200',
  };

  const sizes = {
    sm: 'text-[10.5px] px-2 py-1 gap-1.5',
    md: 'text-[11px] px-2.5 py-1 gap-1.5',
    lg: 'text-xs px-3 py-1.5 gap-2',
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
            'w-1.5 h-1.5 rounded-[2px] shrink-0',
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
