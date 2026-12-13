import React from 'react';

/**
 * Architectural Brand Mark — Crisp Forest/Sakura geometric monogram with sharp edges.
 */
export const BrandMark = ({ size = 34, variant = 'forest', className = '' }) => {
  const isLight = variant === 'light' || variant === 'sakura';
  const fill = variant === 'sakura' ? '#F2B8C6' : isLight ? '#FAF3E7' : '#163D32';
  const stroke = variant === 'sakura' || isLight ? '#163D32' : '#FAF3E7';
  const accent = variant === 'sakura' ? '#163D32' : '#F2B8C6';

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 36 36"
      fill="none"
      aria-hidden="true"
      className={`shrink-0 ${className}`}
    >
      <path d="M0 0h28l8 8v28H0V0z" fill={fill} />
      <path
        d="M9 11.5h18M18 11.5v15M18 18.5h7"
        stroke={stroke}
        strokeWidth="2.6"
        strokeLinecap="square"
      />
      <rect x="24.5" y="23" width="4.5" height="4.5" fill={accent} />
    </svg>
  );
};

/**
 * Geometric Five-Petal Cherry Blossom Emblem — crisp vector architectural floral seal.
 */
export const SakuraCrest = ({
  size = 24,
  petalColor = '#F2B8C6',
  strokeColor = '#163D32',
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
      d="M16 2c2 4 3 6.5 1.5 9.4 2.8-1.8 5.8-2.9 9.5-1.1-1.9 3.6-3.9 5.6-7.1 6.3 2.9 1.6 4.5 4.2 4.1 8.4-3.7-1-6.1-2.6-7.5-5.6-1.4 3-3.8 4.6-7.5 5.6-.4-4.2 1.2-6.8 4.1-8.4C9.9 15.9 7.9 13.9 6 10.3c3.7-1.8 6.7-.7 9.5 1.1C14 8.5 15 6 16 2z"
      fill={petalColor}
      stroke={strokeColor}
      strokeWidth="1.2"
      strokeLinejoin="round"
    />
    <circle cx="16" cy="15.8" r="2.7" fill={coreColor} stroke={strokeColor} strokeWidth="1.1" />
  </svg>
);

/**
 * Editorial Botanical Rule — thin architectural lines punctuated by sakura seal.
 */
export const BotanicalDivider = ({ tone = 'forest', className = '' }) => {
  const line = tone === 'light' ? 'rgba(250,243,231,0.28)' : 'rgba(22,61,50,0.22)';
  return (
    <div className={`flex items-center gap-4 w-full ${className}`} aria-hidden="true">
      <div className="h-[1px] flex-1" style={{ backgroundColor: line }} />
      <SakuraCrest
        size={20}
        petalColor="#F2B8C6"
        strokeColor={tone === 'light' ? '#FAF3E7' : '#163D32'}
        coreColor="#EFC3A4"
      />
      <div className="h-[1px] flex-1" style={{ backgroundColor: line }} />
    </div>
  );
};

/**
 * Lush Layered Forest Hills & Sweeping Sakura Boughs Vector Art — featherlight, zero raster bloat.
 */
export const BotanicalCanopyScene = ({ className = '' }) => (
  <svg
    viewBox="0 0 640 520"
    fill="none"
    aria-hidden="true"
    className={`w-full h-full pointer-events-none select-none ${className}`}
  >
    {/* Layered Sunrise Peach Sun Disk */}
    <circle cx="465" cy="128" r="96" fill="#EFC3A4" fillOpacity="0.88" />
    <circle cx="465" cy="128" r="126" stroke="#F2B8C6" strokeOpacity="0.45" strokeWidth="1.5" strokeDasharray="6 6" />

    {/* Sweeping Organic Garden Hills */}
    <path
      d="M-20 430 C 120 330, 260 400, 420 310 C 520 250, 610 290, 670 250 L 670 540 L -20 540 Z"
      fill="#748C65"
    />
    <path
      d="M-20 470 C 140 390, 310 475, 490 365 C 570 315, 620 340, 670 315 L 670 540 L -20 540 Z"
      fill="#236B50"
    />
    <path
      d="M-20 500 C 180 430, 380 510, 670 405 L 670 540 L -20 540 Z"
      fill="#0A1E18"
    />

    {/* Sculptural Arching Blossom Branch */}
    <path
      d="M655 58 C 520 90, 420 150, 290 142 C 210 137, 130 165, 55 215"
      stroke="#0A1E18"
      strokeWidth="6"
      strokeLinecap="round"
    />
    <path
      d="M425 130 C 370 72, 305 46, 225 48"
      stroke="#0A1E18"
      strokeWidth="4"
      strokeLinecap="round"
    />
    <path
      d="M270 142 C 235 195, 225 245, 248 292"
      stroke="#0A1E18"
      strokeWidth="3.5"
      strokeLinecap="round"
    />

    {/* Foliage & Blossoms Clusters */}
    <ellipse cx="148" cy="180" rx="22" ry="8" transform="rotate(-18 148 180)" fill="#A8BFA5" />
    <ellipse cx="365" cy="90" rx="26" ry="9" transform="rotate(14 365 90)" fill="#DCEBD8" />
    <ellipse cx="520" cy="108" rx="24" ry="8" transform="rotate(-24 520 108)" fill="#A8BFA5" />

    <g transform="translate(200, 24)"><SakuraCrest size={48} petalColor="#F2B8C6" strokeColor="#163D32" coreColor="#EFC3A4" /></g>
    <g transform="translate(290, 112)"><SakuraCrest size={56} petalColor="#F9E5E9" strokeColor="#163D32" coreColor="#F2B8C6" /></g>
    <g transform="translate(382, 54)"><SakuraCrest size={38} petalColor="#F2B8C6" strokeColor="#163D32" coreColor="#EFC3A4" /></g>
    <g transform="translate(105, 162)"><SakuraCrest size={46} petalColor="#F2B8C6" strokeColor="#163D32" coreColor="#EFC3A4" /></g>
    <g transform="translate(26, 198)"><SakuraCrest size={34} petalColor="#F9E5E9" strokeColor="#6B213B" coreColor="#EFC3A4" /></g>
    <g transform="translate(222, 260)"><SakuraCrest size={40} petalColor="#F2B8C6" strokeColor="#163D32" coreColor="#EFC3A4" /></g>
    <g transform="translate(495, 42)"><SakuraCrest size={42} petalColor="#F9E5E9" strokeColor="#163D32" coreColor="#D98FA5" /></g>

    {/* Drifting Petals */}
    <ellipse cx="170" cy="295" rx="7" ry="4" transform="rotate(32 170 295)" fill="#F2B8C6" />
    <ellipse cx="340" cy="245" rx="6" ry="3.5" transform="rotate(-24 340 245)" fill="#F9E5E9" />
    <ellipse cx="440" cy="220" rx="8" ry="4" transform="rotate(15 440 220)" fill="#EFC3A4" />
  </svg>
);

/**
 * Corner Branch Accent for quiet editorial section transitions.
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
      strokeOpacity="0.4"
      strokeWidth="2.4"
      strokeLinecap="round"
    />
    <path
      d="M190 54 C174 30, 145 20, 118 22"
      stroke="#163D32"
      strokeOpacity="0.35"
      strokeWidth="1.8"
      strokeLinecap="round"
    />
    <path
      d="M226 30 C238 14, 256 14, 256 26 C246 34, 234 34, 226 30Z"
      fill="#748C65"
      fillOpacity="0.55"
    />
    <g transform="translate(106,12)">
      <SakuraCrest size={28} petalColor="#F2B8C6" strokeColor="#163D32" coreColor="#EFC3A4" />
    </g>
    <g transform="translate(174,40)">
      <SakuraCrest size={22} petalColor="#F9E5E9" strokeColor="#163D32" coreColor="#D98FA5" />
    </g>
    <g transform="translate(8,120)">
      <SakuraCrest size={26} petalColor="#F2B8C6" strokeColor="#163D32" coreColor="#EFC3A4" />
    </g>
  </svg>
);

/**
 * Oversized Brutalist Rotatable Crest Medallion (circular geometry, zero pill shape).
 */
export const CanopySealStamp = ({ label = 'EDITION 01', size = 84, className = '' }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 100 100"
    fill="none"
    aria-hidden="true"
    className={`shrink-0 ${className}`}
  >
    <circle cx="50" cy="50" r="46" stroke="currentColor" strokeOpacity="0.65" strokeWidth="1.5" strokeDasharray="3 4" />
    <circle cx="50" cy="50" r="39" stroke="currentColor" strokeOpacity="0.4" strokeWidth="1" />
    <g transform="translate(36, 26)">
      <SakuraCrest size={28} petalColor="#F2B8C6" strokeColor="#163D32" coreColor="#EFC3A4" />
    </g>
    <text
      x="50"
      y="71"
      textAnchor="middle"
      fill="currentColor"
      fontSize="7"
      fontWeight="700"
      letterSpacing="1.4"
      style={{ fontFamily: 'JetBrains Mono, monospace' }}
    >
      {label}
    </text>
  </svg>
);

/**
 * Dynamic Arch Wave Band transitioning cleanly between brutalist sections.
 */
export const KaresansuiWaveStrip = ({
  topColor = 'transparent',
  fillColor = '#0A1E18',
  className = '',
}) => (
  <div className={`w-full overflow-hidden leading-none ${className}`} style={{ backgroundColor: topColor }} aria-hidden="true">
    <svg viewBox="0 0 1440 60" fill="none" preserveAspectRatio="none" className="w-full h-10 sm:h-14 block">
      <path
        d="M0 36 C 240 64, 480 4, 720 34 C 960 64, 1200 6, 1440 28 L 1440 60 L 0 60 Z"
        fill={fillColor}
      />
      <path
        d="M0 24 C 240 52, 480 -8, 720 22 C 960 52, 1200 -6, 1440 16"
        stroke="#F2B8C6"
        strokeWidth="2"
      />
    </svg>
  </div>
);
