import React from 'react';

/**
 * Oversized Architectural TeamFlow Emblem (default 44px).
 * Interlocking Warm Bone, Crimson Vermilion, and Petrol Teal modular grid.
 */
export const BrandEmblem = ({ size = 44, variant = 'dark', className = '' }) => {
  const isLight = variant === 'light';
  const baseBg = isLight ? '#F7F2EB' : '#141210';
  const topBar = isLight ? '#141210' : '#F7F2EB';
  const vermilion = '#93000B';
  const petrol = isLight ? '#0F4C5C' : '#1F7A91';

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 44 44"
      fill="none"
      aria-hidden="true"
      className={`shrink-0 ${className}`}
    >
      <rect width="44" height="44" rx="8" fill={baseBg} />
      <rect x="8.5" y="9" width="27" height="7" rx="2" fill={topBar} />
      <rect x="8.5" y="19.5" width="8.5" height="15.5" rx="2" fill={vermilion} />
      <rect x="20.5" y="19.5" width="15" height="7" rx="2" fill={petrol} />
      <rect x="20.5" y="29.5" width="7.5" height="5.5" rx="1.5" fill={topBar} />
    </svg>
  );
};

/**
 * Architectural Horizontal Section Rule with Mono Index Label.
 */
export const HorizontalRule = ({ index, label, className = '' }) => (
  <div className={`flex items-center gap-3 w-full ${className}`}>
    {index && (
      <span className="font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-ink-500">
        {index}
      </span>
    )}
    <div className="h-px flex-1 bg-stone-400/70" aria-hidden="true" />
    {label && (
      <span className="font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-ink-500">
        {label}
      </span>
    )}
  </div>
);

export default BrandEmblem;
