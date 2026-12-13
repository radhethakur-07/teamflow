import React from 'react';

/**
 * Geometric TeamFlow Monogram Mark with signature Sakura Petal & Warm Peach Dewdrop.
 */
export const BrandMark = ({ size = 36, variant = 'forest', className = '' }) => {
  const isLightTile = variant === 'light' || variant === 'sakura';
  const tileFill =
    variant === 'sakura' ? '#F2B8C6' : isLightTile ? '#FAF3E7' : '#163D32';
  const glyphStroke =
    variant === 'sakura' || isLightTile ? '#163D32' : '#FAF3E7';
  const petalFill = variant === 'sakura' ? '#163D32' : '#F2B8C6';
  const dewFill = variant === 'sakura' ? '#6B213B' : '#EFC3A4';

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 36 36"
      fill="none"
      aria-hidden="true"
      className={`shrink-0 ${className}`}
    >
      <rect width="36" height="36" rx="10" fill={tileFill} />
      <rect
        x="1"
        y="1"
        width="34"
        height="34"
        rx="9"
        stroke={isLightTile ? '#163D32' : '#236B50'}
        strokeOpacity="0.45"
        strokeWidth="1.2"
      />
      <path
        d="M9.5 11.5h17M18 11.5v15M18 18.5h7.5"
        stroke={glyphStroke}
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="26.5" cy="11.5" r="3" fill={petalFill} />
      <circle cx="11.5" cy="24.5" r="2" fill={dewFill} />
    </svg>
  );
};

/**
 * Five-petal cherry blossom silhouette crest with botanical stamen core.
 */
export const SakuraCrest = ({
  size = 24,
  petalColor = '#F2B8C6',
  strokeColor = '#6B213B',
  coreColor = '#EFC3A4',
  className = '',
}) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 32 32"
    fill="none"
    aria-hidden="true"
    className={`shrink-0 ${className}`}
  >
    <path
      d="M16 2.2c1.7 3.8 2.9 6.2 1.6 9.1 2.7-1.7 5.5-2.8 9.2-1.2-1.8 3.6-3.7 5.6-6.9 6.3 2.8 1.6 4.4 4.1 4.1 8.2-3.7-.9-6-2.5-7.4-5.4-1.3 2.9-3.6 4.5-7.3 5.4-.3-4.1 1.3-6.6 4.1-8.2-3.2-.7-5.1-2.7-6.9-6.3 3.7-1.6 6.5-.5 9.2 1.2C13.1 8.4 14.3 6 16 2.2z"
      fill={petalColor}
      stroke={strokeColor}
      strokeWidth="1.15"
      strokeLinejoin="round"
    />
    <circle cx="16" cy="15.8" r="2.6" fill={coreColor} stroke={strokeColor} strokeWidth="1" />
  </svg>
);

/**
 * Editorial botanical horizontal ornament divider flanked by double hairlines and sakura blossom.
 */
export const BotanicalDivider = ({ tone = 'forest', className = '' }) => {
  const lineColor = tone === 'light' ? 'rgba(250,243,231,0.22)' : 'rgba(22,61,50,0.18)';
  const petal = tone === 'light' ? '#F2B8C6' : '#F2B8C6';
  const stroke = tone === 'light' ? '#FAF3E7' : '#6B213B';

  return (
    <div className={`flex items-center gap-4 w-full ${className}`} aria-hidden="true">
      <div className="h-[1.5px] flex-1" style={{ backgroundColor: lineColor }} />
      <div className="flex items-center gap-2">
        <span className="w-1.5 h-1.5 rounded-full bg-peach-300" />
        <SakuraCrest size={20} petalColor={petal} strokeColor={stroke} coreColor="#EFC3A4" />
        <span className="w-1.5 h-1.5 rounded-full bg-forest-400" />
      </div>
      <div className="h-[1.5px] flex-1" style={{ backgroundColor: lineColor }} />
    </div>
  );
};

/**
 * Sweeping corner cherry blossom & forest leaf botanical vignette SVG.
 */
export const CherryBranchCorner = ({ className = '', flip = false }) => (
  <svg
    viewBox="0 0 280 180"
    fill="none"
    aria-hidden="true"
    className={`pointer-events-none select-none ${flip ? 'scale-x-[-1]' : ''} ${className}`}
  >
    <path
      d="M278 16 C220 34, 175 68, 128 84 C88 97, 50 100, 14 134"
      stroke="#163D32"
      strokeOpacity="0.28"
      strokeWidth="2.4"
      strokeLinecap="round"
    />
    <path
      d="M190 54 C174 30, 145 20, 118 22"
      stroke="#163D32"
      strokeOpacity="0.24"
      strokeWidth="1.8"
      strokeLinecap="round"
    />
    <path
      d="M124 85 C106 114, 102 138, 114 162"
      stroke="#236B50"
      strokeOpacity="0.24"
      strokeWidth="1.6"
      strokeLinecap="round"
    />
    {/* Leaf Silhouettes */}
    <path
      d="M226 30 C238 14, 256 14, 256 26 C246 34, 234 34, 226 30Z"
      fill="#748C65"
      fillOpacity="0.35"
    />
    <path
      d="M84 96 C66 80, 48 84, 52 98 C64 102, 74 102, 84 96Z"
      fill="#236B50"
      fillOpacity="0.28"
    />
    {/* Layered Blossoms */}
    <g transform="translate(106,12)">
      <SakuraCrest size={28} petalColor="#F2B8C6" strokeColor="#6B213B" coreColor="#EFC3A4" />
    </g>
    <g transform="translate(174,40)">
      <SakuraCrest size={22} petalColor="#F9E5E9" strokeColor="#6B213B" coreColor="#D98FA5" />
    </g>
    <g transform="translate(8,120)">
      <SakuraCrest size={26} petalColor="#F2B8C6" strokeColor="#6B213B" coreColor="#EFC3A4" />
    </g>
    <circle cx="72" cy="54" r="3.5" fill="#F2B8C6" fillOpacity="0.65" />
    <circle cx="152" cy="116" r="2.8" fill="#EFC3A4" fillOpacity="0.75" />
    <circle cx="242" cy="78" r="2.5" fill="#D98FA5" fillOpacity="0.55" />
  </svg>
);

/**
 * Circular Japanese editorial stamp seal emblem for editorial headers and bento anchors.
 */
export const CanopySealStamp = ({ label = 'SANCTUARY', size = 84, className = '' }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 100 100"
    fill="none"
    aria-hidden="true"
    className={`shrink-0 ${className}`}
  >
    <circle
      cx="50"
      cy="50"
      r="46"
      stroke="currentColor"
      strokeOpacity="0.28"
      strokeWidth="1.5"
      strokeDasharray="4 4"
    />
    <circle cx="50" cy="50" r="37" stroke="currentColor" strokeOpacity="0.18" strokeWidth="1" />
    <g transform="translate(36, 33)">
      <SakuraCrest size={28} petalColor="#F2B8C6" strokeColor="#163D32" coreColor="#EFC3A4" />
    </g>
    <text
      x="50"
      y="76"
      textAnchor="middle"
      fill="currentColor"
      fontSize="7.5"
      fontWeight="700"
      letterSpacing="2.2"
      style={{ fontFamily: 'JetBrains Mono, monospace' }}
    >
      {label}
    </text>
  </svg>
);

/**
 * Layered Japanese garden undulating wave band divider.
 */
export const KaresansuiWaveStrip = ({
  topColor = 'transparent',
  fillColor = '#163D32',
  className = '',
}) => (
  <div className={`w-full overflow-hidden leading-none ${className}`} style={{ backgroundColor: topColor }} aria-hidden="true">
    <svg viewBox="0 0 1440 56" fill="none" preserveAspectRatio="none" className="w-full h-9 sm:h-12 block">
      <path
        d="M0 32 C 240 60, 480 4, 720 32 C 960 60, 1200 6, 1440 28 L 1440 56 L 0 56 Z"
        fill={fillColor}
      />
      <path
        d="M0 24 C 240 52, 480 -4, 720 24 C 960 52, 1200 -2, 1440 20"
        stroke="#F2B8C6"
        strokeOpacity="0.45"
        strokeWidth="1.8"
      />
    </svg>
  </div>
);
