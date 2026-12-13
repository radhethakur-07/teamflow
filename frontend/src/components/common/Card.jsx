import React from 'react';
import { cn } from '../../utils/cn.js';

export const Card = ({
  children,
  className = '',
  elevation = 'flat',
  padding = 'md',
  tone = 'cream',
  shape = 'monolith',
  interactive = false,
  ...props
}) => {
  const tones = {
    cream: 'bg-cream-50 border-forest-900/30 text-charcoal',
    white: 'bg-cream-50 border-forest-900/30 text-charcoal',
    ivory: 'bg-cream-200 border-forest-900/30 text-charcoal',
    mint: 'bg-forest-100 border-forest-900/40 text-forest-900',
    moss: 'mat-deep-moss border-forest-950 text-cream',
    sage: 'mat-moss-stone border-forest-950 text-forest-950',
    blush: 'mat-blush-vellum border-forest-900/40 text-forest-900',
    sakura: 'mat-sakura-petal border-forest-900 text-forest-900',
    rose: 'mat-rose-quartz border-forest-950 text-forest-950',
    peach: 'mat-peach-plaster border-forest-900/70 text-forest-900',
    forest: 'mat-forest-lacquer border-forest-950 text-cream',
    midnight: 'bg-forest-950 border-forest-800 text-cream',
    postal: 'bg-cream-50 border-forest-900 text-charcoal',
  };

  const shapes = {
    monolith: 'rounded-none',
    arch: 'rounded-t-[68px] rounded-b-none',
    leaf: 'rounded-tr-[38px] rounded-bl-[38px] rounded-tl-none rounded-br-none',
    leafFlip: 'rounded-tl-[38px] rounded-br-[38px] rounded-tr-none rounded-bl-none',
    soft: 'rounded-[4px]',
  };

  const elevations = {
    none: 'border-0',
    flat: 'border-[1.5px]',
    sm: 'border-[1.5px] shadow-xs',
    md: 'border-[1.5px] shadow-soft',
    lg: 'border-2 shadow-elevated',
    postal: 'border-2 shadow-soft',
  };

  const paddings = {
    none: 'p-0',
    sm: 'p-4',
    md: 'p-5',
    lg: 'p-6',
  };

  return (
    <div
      className={cn(
        'relative overflow-hidden transition-[transform,border-color,box-shadow] duration-200 ease-botanical',
        interactive && 'hover:-translate-y-0.5 hover:border-forest-900',
        tones[tone] || tones.cream,
        shapes[shape] || shapes.monolith,
        elevations[elevation] || elevations.flat,
        paddings[padding] || paddings.md,
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
};

export default Card;
