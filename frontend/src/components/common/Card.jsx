import React from 'react';
import { cn } from '../../utils/cn.js';

export const Card = ({
  children,
  className = '',
  elevation = 'flat',
  padding = 'md',
  tone = 'bone',
  interactive = false,
  ...props
}) => {
  const tones = {
    bone: 'bg-stone-50 border-stone-300 text-ink',
    stone1: 'bg-stone-100 border-stone-300 text-ink',
    stone2: 'bg-stone-200 border-stone-400 text-ink',
    petrol: 'bg-petrol-100 border-petrol/30 text-petrol-900',
    vermilion: 'bg-vermilion-50 border-vermilion/30 text-vermilion-900',
    dark: 'bg-ink border-ink-800 text-bone',
    // Legacy tone compatibility mapped onto Warm Bone & Stepped Stone
    cream: 'bg-stone-50 border-stone-300 text-ink',
    white: 'bg-stone-50 border-stone-300 text-ink',
    ivory: 'bg-stone-100 border-stone-300 text-ink',
    mint: 'bg-petrol-100 border-petrol/30 text-petrol-900',
    moss: 'bg-moss-100 border-moss-600/35 text-ink',
    sage: 'bg-stone-100 border-stone-400 text-ink',
    blush: 'bg-vermilion-50 border-vermilion/25 text-ink',
    sakura: 'bg-vermilion-100 border-vermilion/30 text-vermilion-900',
    rose: 'bg-vermilion-100 border-vermilion/35 text-vermilion-900',
    peach: 'bg-stone-200 border-stone-400 text-ink',
    forest: 'bg-ink border-ink-800 text-bone',
    midnight: 'bg-ink border-ink-800 text-bone',
    postal: 'bg-stone-50 border-stone-400 text-ink',
  };

  const elevations = {
    none: 'border-0',
    flat: 'border',
    sm: 'border shadow-xs',
    md: 'border shadow-soft',
    lg: 'border shadow-elevated',
    postal: 'border shadow-soft',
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
        'relative rounded-[12px] overflow-hidden transition-[transform,border-color,box-shadow] duration-150 ease-studio',
        interactive && 'hover:-translate-y-0.5 hover:border-ink-600',
        tones[tone] || tones.bone,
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
